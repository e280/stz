
import "./symbols.js"
import {SuppressError} from "./suppress-error.js"

export class DisposableStack {
	#stack: (() => void)[] | undefined = []

	get disposed() {
		return this.#stack === undefined
	}

	#pending() {
		if (!this.#stack)
			throw new ReferenceError("stack is disposed")
		return this.#stack
	}

	use<X extends Disposable | null | undefined>(value: X): X {
		const stack = this.#pending()

		if (value != null) {
			if (typeof value !== "object" && typeof value !== "function")
				throw new TypeError("invalid disposable")

			const dispose = value[Symbol.dispose]

			if (typeof dispose !== "function")
				throw new TypeError("invalid disposable")

			stack.push(() => dispose.call(value))
		}

		return value
	}

	adopt<X>(value: X, onDispose: (value: X) => void): X {
		const stack = this.#pending()

		if (typeof onDispose !== "function")
			throw new TypeError("invalid disposer")

		stack.push(() => onDispose(value))
		return value
	}

	defer(onDispose: () => void): void {
		const stack = this.#pending()

		if (typeof onDispose !== "function")
			throw new TypeError("invalid disposer")

		stack.push(onDispose)
	}

	move(): DisposableStack {
		const stack = this.#pending()
		const next = new DisposableStack()
		next.#stack = stack
		this.#stack = undefined
		return next
	}

	dispose(): void {
		const stack = this.#stack
		if (!stack) return
		this.#stack = undefined

		let failed = false
		let error: unknown

		while (stack.length) {
			const fn = stack.pop()!

			try {
				fn()
			}
			catch (e) {
				error = failed ? new SuppressError(e, error) : e
				failed = true
			}
		}

		if (failed) throw error
	}

	[Symbol.dispose](): void {
		this.dispose()
	}

	get [Symbol.toStringTag]() {
		return "DisposableStack"
	}
}


