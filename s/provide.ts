
import {obmap} from "./ob.js"

export function provide<
		X,
		Fns extends Record<string, (x: X) => any>
	>(x: X, fns: Fns) {

	return obmap(fns, fn => fn(x)) as {
		[K in keyof Fns]: ReturnType<Fns[K]>
	}
}

