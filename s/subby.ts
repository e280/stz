
import "./pony/symbols.js"
import {defer, Deferred} from "./defer.js"

export type Off = (() => void) & Disposable
export type On<P extends any[] = []> = (fn: Fn<P>) => Off
export type Publish<P extends any[] = []> = (...p: P) => void

export type Subby<P extends any[] = []> = On<P> & ReturnType<typeof mk<P>>
export type Pubby<P extends any[] = []> = Publish<P> & ReturnType<typeof mk<P>>

export function subby<P extends any[] = []>(fn?: Fn<P>) {
	const tools = mk<P>()
	const subby = (fn: Fn<P>) => tools.on(fn)
	Object.assign(subby, tools)
	if (fn) tools.on(fn)
	return subby as Subby<P>
}

export function pubby<P extends any[] = []>(fn?: Fn<P>) {
	const tools = mk<P>()
	const pubby = (...p: P) => tools.publish(...p)
	Object.assign(pubby, tools)
	if (fn) tools.on(fn)
	return pubby as Pubby<P>
}

type Fn<P extends any[]> = (...p: P) => unknown

function off(fn: () => void): Off {
	return Object.assign(fn, {[Symbol.dispose]: fn})
}

function mk<P extends any[]>() {
	const set = new Set<Fn<P>>()

	let waiter: Deferred<P> | undefined
	const next = () => waiter ??= defer()
	const resolveWaiter = (p: P) => {
		const ready = waiter
		waiter = undefined
		ready?.resolve(p)
	}

	const on = (fn: Fn<P>) => {
		set.add(fn)
		return off(() => void set.delete(fn))
	}

	const once = (fn: Fn<P>) => {
		const stop = on((...p) => {
			stop()
			fn(...p)
		})
		return stop
	}

	const publish = (...p: P) => {
		resolveWaiter(p)
		for (const fn of [...set])
			fn(...p)
	}

	const publishAsync = async(...p: P) => {
		resolveWaiter(p)
		await Promise.all([...set].map(async fn => fn(...p)))
	}

	const clear = () => set.clear()
	const dispose = clear

	return {
		set, on, once, publish, publishAsync, next, clear, dispose,
		[Symbol.dispose]: dispose,
	}
}

