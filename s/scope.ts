
import "./pony/symbols.js"
import {isHappy} from "./is.js"
import {DisposableStack} from "./pony/disposable-stack.js"
import {AsyncDisposableStack} from "./pony/async-disposable-stack.js"

type Resource = Disposable | null | undefined
type AsyncResource = Resource | AsyncDisposable

type Cleanup = () => void
type AsyncCleanup = () => void | PromiseLike<void>

export type Scope = {
	<X extends Resource>(x?: X): X
	readonly disposed: boolean
	use<X extends Resource>(x: X): X
	adopt<X>(x: X, fn: (x: X) => void): X
	defer(fn: Cleanup): void
	move(): Scope
	dispose(): void
	[Symbol.dispose](): void
	readonly [Symbol.toStringTag]: string
}

export type AsyncScope = {
	<X extends AsyncResource>(x?: X): X
	readonly disposed: boolean
	use<X extends AsyncResource>(x: X): X
	adopt<X>(x: X, fn: (x: X) => void | PromiseLike<void>): X
	defer(fn: AsyncCleanup): void
	move(): AsyncScope
	disposeAsync(): Promise<void>
	[Symbol.asyncDispose](): Promise<void>
	readonly [Symbol.toStringTag]: string
}

export function scope(x?: Resource): Scope {
	const use = wrapSync(new DisposableStack())
	if (isHappy(x)) use(x)
	return use
}

scope.defer = (fn: Cleanup): Scope => {
	const use = scope()
	use.defer(fn)
	return use
}

export function asyncScope(x?: AsyncResource): AsyncScope {
	const scope = wrapAsync(new AsyncDisposableStack())
	if (isHappy(x)) scope(x)
	return scope
}

asyncScope.defer = (fn: AsyncCleanup): AsyncScope => {
	const scope = asyncScope()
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

function wrapSync(stack: DisposableStack): Scope {
	const scope = <X extends Resource>(x: X) => stack.use(x)
	Object.defineProperty(scope, _stack, {value: stack})
	return Object.setPrototypeOf(scope, SyncMethods.prototype) as Scope
}

function wrapAsync(stack: AsyncDisposableStack): AsyncScope {
	const scope = <X extends AsyncResource>(x: X) => stack.use(x)
	Object.defineProperty(scope, _stack, {value: stack})
	return Object.setPrototypeOf(scope, AsyncMethods.prototype) as AsyncScope
}

