
import "./symbols.js"
import {SuppressError} from "./suppress-error.js"

export class AsyncDisposableStack {
	#stack: ((() => void | PromiseLike<void>) | undefined)[] | undefined = []

	get disposed() {
		return this.#stack === undefined
	}

	#pending() {
		if (!this.#stack)
			throw new ReferenceError("stack is disposed")
		return this.#stack
	}

	use<X extends AsyncDisposable | Disposable | null | undefined>(value: X): X {
		const stack = this.#pending()

		if (value == null) {
			stack.push(undefined)
			return value
		}

		if (typeof value !== "object" && typeof value !== "function")
			throw new TypeError("invalid disposable")

		const resource = value as Partial<AsyncDisposable & Disposable>
		const asyncDispose = resource[Symbol.asyncDispose]

		if (asyncDispose != null) {
			if (typeof asyncDispose !== "function")
				throw new TypeError("invalid async disposable")

			stack.push(() => Reflect.apply(asyncDispose, value, []))
		}
		else {
			const dispose = resource[Symbol.dispose]

			if (typeof dispose !== "function")
				throw new TypeError("invalid disposable")

			stack.push(async () => {
				Reflect.apply(dispose, value, [])
			})
		}

		return value
	}

	adopt<X>(value: X, onDispose: (value: X) => void | PromiseLike<void>): X {
		const stack = this.#pending()

		if (typeof onDispose !== "function")
			throw new TypeError("invalid disposer")

		stack.push(() => onDispose(value))
		return value
	}

	defer(onDispose: () => void | PromiseLike<void>): void {
		const stack = this.#pending()

		if (typeof onDispose !== "function")
			throw new TypeError("invalid disposer")

		stack.push(onDispose)
	}

	move(): AsyncDisposableStack {
		const stack = this.#pending()
		const next = new AsyncDisposableStack()
		next.#stack = stack
		this.#stack = undefined
		return next
	}

	async disposeAsync(): Promise<void> {
		const stack = this.#stack
		if (!stack)
			return

		this.#stack = undefined

		let failed = false
		let error: unknown
		let needsAwait = false
		let hasAwaited = false

		while (stack.length) {
			const fn = stack.pop()

			if (!fn) {
				needsAwait = true
				continue
			}

			try {
				const result = fn()
				hasAwaited = true
				await result
			}
			catch (e) {
				error = failed ? new SuppressError(e, error) : e
				failed = true
			}
		}

		if (needsAwait && !hasAwaited)
			await Promise.resolve()

		if (failed)
			throw error
	}

	[Symbol.asyncDispose](): Promise<void> {
		return this.disposeAsync()
	}

	get [Symbol.toStringTag]() {
		return "AsyncDisposableStack"
	}
}

