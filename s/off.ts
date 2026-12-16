
import "./pony/symbols.js"

export type Off = (() => void) & Disposable

export function off(fn: () => void): Off {
	return Object.assign(fn, {[Symbol.dispose]: fn})
}

