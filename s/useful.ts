
/// <reference lib="esnext.disposable" preserve="true" />

// TODO

export type Useful = {
	<X extends Disposable | null | undefined>(x: X): X
	readonly disposed: boolean
	use: <X extends Disposable | null | undefined>(x: X) => X
	adopt: <X>(x: X, onDispose: (x: X) => void) => X
	defer: (fn: () => void) => void
	move: () => Useful
	dispose: () => void
	[Symbol.dispose]: () => void
	readonly [Symbol.toStringTag]: string
}

// function lol(d: DisposableStack) {}
// lol({} as Useful)

