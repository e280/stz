
import "./pony/symbols.js"
import {DisposableStack} from "./pony/disposable-stack.js"

export type Scoped = {
	<X extends Disposable | null | undefined>(x: X): X
	readonly disposed: boolean
	use: <X extends Disposable | null | undefined>(x: X) => X
	adopt: <X>(x: X, onDispose: (x: X) => void) => X
	defer: (fn: () => void) => void
	move: () => Scoped
	dispose: () => void
	[Symbol.dispose]: () => void
	readonly [Symbol.toStringTag]: string
}

export function scoped<X extends Disposable | null>(x?: X): Scoped {
	const scope = wrap(new DisposableStack())
	scope.use(x)
	return scope
}

scoped.defer = (dispose: () => void) => {
	const scope = scoped()
	scope.defer(dispose)
	return scope
}

function wrap(stack: DisposableStack): Scoped {
	const use = stack.use.bind(stack)
	const dispose = stack.dispose.bind(stack)

	return Object.defineProperty(
		Object.assign(use, {
			use,
			dispose,
			adopt: stack.adopt.bind(stack),
			defer: stack.defer.bind(stack),
			move: () => wrap(stack.move()),
			[Symbol.dispose]: dispose,
			[Symbol.toStringTag]: "Scopey",
		}),
		"disposed",
		{get: () => stack.disposed},
	) as Scoped
}

