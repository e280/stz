
import {isFn} from "./is.js"

export const defaultTimeout = 60_000

export class DeadlineError extends Error {
	name = this.constructor.name
	constructor(public milliseconds: number) {
		super(`deadline exceeded (${(milliseconds / 1000).toFixed(1)} seconds)`)
	}
}

async function invoke<R>(fn: Promise<R> | (() => Promise<R>)) {
	return isFn(fn)
		? fn()
		: fn
}

/** set a deadline for a fn to do something, will reject with a `DeadlineError` if it takes too long */
export function deadline<R>(milliseconds: number | undefined | null, fn: Promise<R> | (() => Promise<R>)) {
	milliseconds ??= defaultTimeout

	if (milliseconds === Infinity)
		return invoke(fn)

	if (milliseconds < 0 || Number.isNaN(milliseconds))
		throw new RangeError("deadline given invalid milliseconds value")

	if (milliseconds === 0)
		return Promise.reject(new DeadlineError(milliseconds))

	return new Promise<R>((resolve, reject) => {
		const id = setTimeout(
			() => reject(new DeadlineError(milliseconds)),
			milliseconds,
		)
		invoke(fn)
			.then(resolve)
			.catch(reject)
			.finally(() => clearTimeout(id))
	})
}

