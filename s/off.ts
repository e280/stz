
export type Off = (() => void) & Disposable

export function off(fn: () => void): Off {
	const fn2 = () => fn()
	fn2[Symbol.dispose] = fn2
	return fn2
}

