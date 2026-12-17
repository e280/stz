
import {suite, expect, test} from "@e280/science"
import {subby} from "./subby.js"
import {asyncScoped, scoped} from "./scoped.js"

export default suite({
	"sync": suite({
		"subby is scopable": test(async() => {
			let lastCall = 0
			const onCall = subby()
			{
				using scope = scoped()
				scope(onCall(() => lastCall++))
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
				using scope = scoped()
				scope(onCall(() => lastCall++))
				onCall.publish()
				expect(lastCall).is(1)
				return scope.move()
			}
			{
				using _ = something()
				onCall.publish()
				expect(lastCall).is(2)
			}
			onCall.publish()
			expect(lastCall).is(2)
		}),
	}),

	"async": suite({
		"subby is async scopable": test(async() => {
			let lastCall = 0
			let cleaned = false
			const onCall = subby()

			{
				await using scope = asyncScoped()

				scope(onCall(() => lastCall++))
				scope.defer(async() => {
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
				await using scope = asyncScoped()

				scope(onCall(() => lastCall++))
				scope.defer(async() => {
					await Promise.resolve()
					cleaned = true
				})

				onCall.publish()
				expect(lastCall).is(1)
				return scope.move()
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

