
export type ObTransform<Ob extends object, Value> = (
	(value: Ob[keyof Ob], key: keyof Ob) => Value
)

export type ObPredicate<Ob extends object> = (
	(value: Ob[keyof Ob], key: keyof Ob) => boolean
)

export const obmap = <Ob extends object, Value>(
		o: Ob,
		transform: ObTransform<Ob, Value>,
	) => {

	return Object.fromEntries(
		Object.entries(o).map(
			([key, value]: any) => [key, transform(value, key)]
		)
	) as {[P in keyof Ob]: Value}
}

export const obfilter = <Ob extends object>(
		o: Ob,
		predicate: ObPredicate<Ob>,
	) => {

	return Object.fromEntries(
		Object.entries(o).filter(
			([key, value]: any) => predicate(value, key)
		)
	) as {[P in keyof Ob]?: Ob[keyof Ob]}
}

