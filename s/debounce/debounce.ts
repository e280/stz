
import {AnyFunction, DebounceReturn} from "./types.js"

export function debounce<xAction extends AnyFunction>(
		delay: number,
		action: xAction,
	): DebounceReturn<xAction> {

	let latestArgs: any[]
	let timeout: any

	let waitingQueue: {
		resolve: (r: ReturnType<xAction>) => void
		reject: (reason: any) => void
	}[] = []

	function reset() {
		latestArgs = []
		if (timeout)
			clearTimeout(timeout)
		timeout = undefined
		waitingQueue = []
	}

	reset()

	return <DebounceReturn<xAction>>((...args) => {
		latestArgs = args

		if (timeout)
			clearTimeout(timeout)

		const promise = new Promise((resolve, reject) => {
			waitingQueue.push({resolve, reject})
		})

		timeout = setTimeout(() => {
			const batch = waitingQueue
			const args = latestArgs
			reset()

			Promise.resolve()
				.then(() => action(...args))
				.then(r => {
					for (const {resolve} of batch)
						resolve(r)
				})
				.catch(err => {
					for (const {reject} of batch)
						reject(err)
				})
		}, delay)

		return promise
	})
}
