
import "./pony/symbols.js"
import {isHappy} from "./is.js"
import {DisposableStack} from "./pony/disposable-stack.js"
import {AsyncDisposableStack} from "./pony/async-disposable-stack.js"

type Resource = Disposable | null | undefined
type AsyncResource = Resource | AsyncDisposable

type Cleanup = () => void
type AsyncCleanup = () => void | PromiseLike<void>

export type Scoped = {
	<X extends Resource>(x?: X): X
	readonly disposed: boolean
	use<X extends Resource>(x: X): X
	adopt<X>(x: X, fn: (x: X) => void): X
	defer(fn: Cleanup): void
	move(): Scoped
	dispose(): void
	[Symbol.dispose](): void
	readonly [Symbol.toStringTag]: string
}

export type AsyncScoped = {
	<X extends AsyncResource>(x?: X): X
	readonly disposed: boolean
	use<X extends AsyncResource>(x: X): X
	adopt<X>(x: X, fn: (x: X) => void | PromiseLike<void>): X
	defer(fn: AsyncCleanup): void
	move(): AsyncScoped
	disposeAsync(): Promise<void>
	[Symbol.asyncDispose](): Promise<void>
	readonly [Symbol.toStringTag]: string
}

export function scoped(x?: Resource): Scoped {
	const scope = wrapSync(new DisposableStack())
	if (isHappy(x)) scope(x)
	return scope
}

scoped.defer = (fn: Cleanup): Scoped => {
	const scope = scoped()
	scope.defer(fn)
	return scope
}

export function asyncScoped(x?: AsyncResource): AsyncScoped {
	const scope = wrapAsync(new AsyncDisposableStack())
	if (isHappy(x)) scope(x)
	return scope
}

asyncScoped.defer = (fn: AsyncCleanup): AsyncScoped => {
	const scope = asyncScoped()
	scope.defer(fn)
	return scope
}

const _stack = Symbol("stack")

class SyncMethods {
	declare [_stack]: DisposableStack

	get disposed() { return this[_stack].disposed }
	get [Symbol.toStringTag]() { return "Scoped" }

	use<X extends Resource>(x: X) {
		return this[_stack].use(x)
	}

	adopt<X>(x: X, fn: (x: X) => void) {
		return this[_stack].adopt(x, fn)
	}

	defer(fn: Cleanup) {
		this[_stack].defer(fn)
	}

	move() {
		return wrapSync(this[_stack].move())
	}

	dispose() {
		this[_stack].dispose()
	}

	[Symbol.dispose]() {
		this.dispose()
	}
}

class AsyncMethods {
	declare [_stack]: AsyncDisposableStack

	get disposed() { return this[_stack].disposed }
	get [Symbol.toStringTag]() { return "AsyncScoped" }

	use<X extends AsyncResource>(x: X) {
		return this[_stack].use(x)
	}

	adopt<X>(x: X, fn: (x: X) => void | PromiseLike<void>) {
		return this[_stack].adopt(x, fn)
	}

	defer(fn: AsyncCleanup) {
		this[_stack].defer(fn)
	}

	move() {
		return wrapAsync(this[_stack].move())
	}

	disposeAsync() {
		return this[_stack].disposeAsync()
	}

	[Symbol.asyncDispose]() {
		return this.disposeAsync()
	}
}

Object.setPrototypeOf(SyncMethods.prototype, Function.prototype)
Object.setPrototypeOf(AsyncMethods.prototype, Function.prototype)

function wrapSync(stack: DisposableStack): Scoped {
	const scope = <X extends Resource>(x: X) => stack.use(x)
	Object.defineProperty(scope, _stack, {value: stack})
	return Object.setPrototypeOf(scope, SyncMethods.prototype) as Scoped
}

function wrapAsync(stack: AsyncDisposableStack): AsyncScoped {
	const scope = <X extends AsyncResource>(x: X) => stack.use(x)
	Object.defineProperty(scope, _stack, {value: stack})
	return Object.setPrototypeOf(scope, AsyncMethods.prototype) as AsyncScoped
}

