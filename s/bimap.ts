
import {canonicalKey, guarantee} from "./utensils/map.js"

export class Bimap<K, V> extends Map<K, V> {
	#keys = new Map<V, K>()

	constructor(entries?: Iterable<readonly [K, V]> | null) {
		super()
		if (entries)
			for (const [key, value] of entries)
				this.set(key, value)
	}

	keyOf(value: V) {
		return this.#keys.get(value)
	}

	override set(key: K, value: V) {
		key = canonicalKey(key)

		if (this.has(key))
			this.#keys.delete(this.get(key)!)

		if (this.#keys.has(value))
			super.delete(this.#keys.get(value)!)

		super.set(key, value)
		this.#keys.set(value, key)
		return this
	}

	override getOrInsert(key: K, value: V): V {
		if (this.has(key))
			return this.get(key)!
		this.set(key, value)
		return value
	}

	override getOrInsertComputed(key: K, make: (key: K) => V): V {
		return guarantee(this, key, make)
	}

	override delete(key: K) {
		if (!this.has(key)) return false
		this.#keys.delete(this.get(key)!)
		return super.delete(key)
	}

	override clear() {
		super.clear()
		this.#keys.clear()
	}
}

