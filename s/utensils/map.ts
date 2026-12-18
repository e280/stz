
import {isFn} from "../is.js"

export type MapLike<K, V> = {
	has(key: K): boolean
	get(key: K): V | undefined
	set(key: K, value: V): unknown
}

export function need<K, V>(
		map: Pick<MapLike<K, V>, "has" | "get">,
		key: K,
		err = (typeof key === "string" ? `needed key not found "${key}"` : "needed key not found"),
	) {
	if (map.has(key))
		return map.get(key) as V
	else
		throw new Error(err)
}

export function guarantee<K, V>(map: MapLike<K, V>, key: K, make: (key: K) => V) {
	if (!isFn(make))
		throw new TypeError("expected a function")

	key = canonicalKey(key)

	if (map.has(key))
		return map.get(key)!
	else {
		const value = make(key)
		map.set(key, value)
		return value
	}
}

export function setEntries<K, V, M extends Pick<MapLike<K, V>, "set">>(map: M, entries: Iterable<[K, V]>) {
	for (const [key, value] of entries)
		map.set(key, value)
	return map
}

export function canonicalKey<K>(key: K) {
	return key === 0
		? 0 as K
		: key
}

