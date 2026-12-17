
import "./pony/symbols.js"
import {DisposableStack} from "./pony/disposable-stack.js"
import {AsyncDisposableStack} from "./pony/async-disposable-stack.js"

type Stack = DisposableStack | AsyncDisposableStack

type Bound<S extends Stack> = S["use"] & Pick<S,
	"disposed" | "use" | "adopt" | "defer" | typeof Symbol.toStringTag>

export type Scoped = Bound<DisposableStack> & {
	move: () => Scoped
	dispose: () => void
	[Symbol.dispose]: () => void
}

export type AsyncScoped = Bound<AsyncDisposableStack> & {
	move: () => AsyncScoped
	disposeAsync: () => Promise<void>
	[Symbol.asyncDispose]: () => Promise<void>
}

export function scoped(x?: Disposable | null): Scoped {
	const scope = wrapSync(new DisposableStack())
	if (x != null) scope(x)
	return scope
}

scoped.defer = (fn: () => void): Scoped => {
	const scope = scoped()
	scope.defer(fn)
	return scope
}

export function asyncScoped(x?: Disposable | AsyncDisposable | null): AsyncScoped {
	const scope = wrapAsync(new AsyncDisposableStack())
	if (x != null) scope(x)
	return scope
}

asyncScoped.defer = (fn: () => void | PromiseLike<void>): AsyncScoped => {
	const scope = asyncScoped()
	scope.defer(fn)
	return scope
}

function wrapSync(stack: DisposableStack): Scoped {
	const dispose = stack.dispose.bind(stack)
	return Object.assign(wrap(stack, "Scoped"), {
		dispose,
		move: () => wrapSync(stack.move()),
		[Symbol.dispose]: dispose,
	})
}

function wrapAsync(stack: AsyncDisposableStack): AsyncScoped {
	const disposeAsync = stack.disposeAsync.bind(stack)
	return Object.assign(wrap(stack, "AsyncScoped"), {
		disposeAsync,
		move: () => wrapAsync(stack.move()),
		[Symbol.asyncDispose]: disposeAsync,
	})
}

function wrap<S extends Stack>(stack: S, tag: string): Bound<S> {
	const use = stack.use.bind(stack)

	return Object.defineProperty(
		Object.assign(use, {
			use,
			adopt: stack.adopt.bind(stack),
			defer: stack.defer.bind(stack),
			[Symbol.toStringTag]: tag,
		}),
		"disposed",
		{get: () => stack.disposed},
	) as Bound<S>
}

