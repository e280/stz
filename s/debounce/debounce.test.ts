
import {expect, test, suite} from "@e280/science"
import {nap} from "../nap.js"
import {defer} from "../defer.js"
import {debounce as debounce} from "./debounce.js"

export default suite({
	"reduces many calls into one": test(async() => {
		let count = 0
		const increment = debounce(100, () => {
			count += 1
		})
		increment()
		increment()
		increment()
		await nap(200)
		expect(count).is(1)
	}),

	"timer gets reset on each call": test(async() => {
		let count = 0
		const increment = debounce(100, () => {
			count += 1
		})
		increment()
		await nap(50)
		increment()
		await nap(50)
		increment()
		await nap(50)
		increment()
		await nap(50)
		increment()
		expect(count).is(0)
		await nap(101)
		expect(count).is(1)
	}),

	"provides a promise that resolves when done": test(async() => {
		let count = 0
		const increment = debounce(100, () => {
			count += 1
		})
		let done = false
		increment()
			.then(() => done = true)
		await nap(50)
		increment()
		await nap(50)
		increment()
		await nap(50)
		increment()
		await nap(50)
		increment()
		expect(done).is(false)
		await nap(201)
		expect(done).is(true)
	}),

	"can wait multiple rounds": test(async() => {
		let count = 0
		const increment = debounce(100, () => {
			count += 1
		})
		await increment()
		expect(count).is(1)
		await increment()
		expect(count).is(2)
	}),

	"errors are passed into promise chain": test(async() => {
		const err = debounce(1, () => {
			throw new Error()
		})
		await expect(async() => err()).throwsAsync()
	}),

	"calls during execution form a new batch": test(async() => {
		const started = defer()
		const release = defer()

		const run = debounce(0, async(n: number) => {
			if (n === 1) {
				started.resolve()
				await release
			}
			return n
		})

		const first = run(1)
		await started

		const second = run(2)
		release.resolve()

		expect(await first).is(1)
		expect(await second).is(2)
	}),
})

