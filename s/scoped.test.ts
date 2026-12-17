
import {suite, expect, test} from "@e280/science"
import {subby} from "./subby.js"
import {asyncScoped, scoped} from "./scoped.js"

export default suite({
	"sync": suite({
		"subby is scopable": test(async() => {
			let lastCall = 0
			const onCall = subby()
			{
				using use = scoped()
				use(onCall(() => lastCall++))
				onCall.publish()
				expect(lastCall).is(1)
			}
			onCall.publish()
			expect(lastCall).is(1)
		}),

		"subby scope is movable": test(async() => {
			let lastCall = 0
			const onCall = subby()
			function something() {
				using use = scoped()
				use(onCall(() => lastCall++))
				onCall.publish()
				expect(lastCall).is(1)
				return use.move()
			}
			{
				using _ = something()
				onCall.publish()
				expect(lastCall).is(2)
			}
			onCall.publish()
			expect(lastCall).is(2)
		}),

		"moved scope is still a proper scope": test(async() => {
			let disposed = 0
			const disposable = {[Symbol.dispose]: () => void disposed++}

			const use = scoped()
			const use2 = use.move()

			expect(use.disposed).is(true)
			expect(use2.disposed).is(false)
			expect(use2(disposable)).is(disposable)

			use.dispose()
			expect(disposed).is(0)

			use2.dispose()
			expect(disposed).is(1)
			expect(use2.disposed).is(true)

			use2.dispose()
			expect(disposed).is(1)
		}),
	}),

	"async": suite({
		"subby is async scopable": test(async() => {
			let lastCall = 0
			let cleaned = false
			const onCall = subby()

			{
				await using use = asyncScoped()

				use(onCall(() => lastCall++))
				use.defer(async() => {
					await Promise.resolve()
					cleaned = true
				})

				onCall.publish()
				expect(lastCall).is(1)
				expect(cleaned).is(false)
			}

			onCall.publish()
			expect(lastCall).is(1)
			expect(cleaned).is(true)
		}),

		"async scope is movable": test(async() => {
			let lastCall = 0
			let cleaned = false
			const onCall = subby()

			async function something() {
				await using use = asyncScoped()

				use(onCall(() => lastCall++))
				use.defer(async() => {
					await Promise.resolve()
					cleaned = true
				})

				onCall.publish()
				expect(lastCall).is(1)
				return use.move()
			}

			{
				await using _ = await something()
				onCall.publish()
				expect(lastCall).is(2)
				expect(cleaned).is(false)
			}

			onCall.publish()
			expect(lastCall).is(2)
			expect(cleaned).is(true)
		}),
	}),
})

