
/** is not null or undefined */
export function isHappy<X>(x: X): x is NonNullable<X> {
	return x !== undefined && x !== null
}

/** is null or undefined */
export function isSad(x: any): x is (undefined | null) {
	return x === undefined || x === null
}

export const isBoolean = (x: any): x is boolean =>
	typeof x === "boolean"

export const isNumber = (x: any): x is number =>
	typeof x === "number"

export const isString = (x: any): x is string =>
	typeof x === "string"

export const isBigint = (x: any): x is bigint =>
	typeof x === "bigint"

export const isObject = <X>(x: X): x is object & NonNullable<X> =>
	typeof x === "object" && x !== null

export const isArray = (x: any | any[]): x is any[] =>
	Array.isArray(x)

export const isFn = (x: any): x is (...a: any[]) => any =>
	typeof x === "function"

export const isSymbol = (x: any): x is symbol =>
	typeof x === "symbol"

