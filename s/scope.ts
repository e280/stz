
export interface Scope extends DisposableStack {
	<R extends Disposable | null | undefined>(resource: R): R
	move(): Scope
}

/** it's a `DisposableStack` which itself is a directly callable alias fn for the `use` method. */
export function scope(stack = new DisposableStack()): Scope {
	const use = stack.use.bind(stack)
	return Object.defineProperties(
		use,
		Object.getOwnPropertyDescriptors({
			use,
			adopt: stack.adopt.bind(stack),
			defer: stack.defer.bind(stack),
			move: () => scope(stack.move()),
			dispose: stack.dispose.bind(stack),
			[Symbol.dispose]: stack[Symbol.dispose].bind(stack),
			[Symbol.toStringTag]: stack[Symbol.toStringTag],
			get disposed() {
				return stack.disposed
			},
		}),
	) as Scope
}

export interface AsyncScope extends AsyncDisposableStack {
	<R extends AsyncDisposable | Disposable | null | undefined>(resource: R): R
	move(): AsyncScope
}

/** it's a `AsyncDisposableStack` which itself is a directly callable alias fn for the `use` method. */
export function asyncScope(stack = new AsyncDisposableStack()): AsyncScope {
	const use = stack.use.bind(stack)
	return Object.defineProperties(
		use,
		Object.getOwnPropertyDescriptors({
			use,
			adopt: stack.adopt.bind(stack),
			defer: stack.defer.bind(stack),
			move: () => asyncScope(stack.move()),
			disposeAsync: stack.disposeAsync.bind(stack),
			[Symbol.asyncDispose]: stack[Symbol.asyncDispose].bind(stack),
			[Symbol.toStringTag]: stack[Symbol.toStringTag],
			get disposed() {
				return stack.disposed
			},
		}),
	) as AsyncScope
}

