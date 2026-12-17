
import {Science, test, expect} from "@e280/science"
import {txt} from "./txt.js"
import {obmap} from "../ob.js"
import {bytes} from "./bytes.js"
import {BaseX} from "./base-x.js"
import {base58, base64, base64url, hex} from "./base-x-codecs.js"
import bytename from "./bytename/bytename.test.js"
import thumbprint from "./bytename/thumbprint.test.js"

const sampleBytes = hex.toBytes("9960cd633a46acfe8307d8a400e842da0d930a75fb8188e0f5da264e4b6b4e5b")
const sampleBytesWithLeadingZeros = hex.toBytes("0000cd633a46acfe8307d8a400e842da0d930a75fb8188e0f5da264e4b6b4e5b")

type ByteUtil = {
	toBytes: (string: string) => Uint8Array
	fromBytes: (bytes: Uint8Array) => string
}

type NumberUtil = {
	toInteger: (s: string) => number
	fromInteger: (n: number) => string
}

function testBytes(util: ByteUtil) {
	return async() => {
		const roundtrip = (original: Uint8Array) => util.toBytes(util.fromBytes(original))
		expect(bytes.eq(sampleBytes, roundtrip(sampleBytes))).ok()
		expect(bytes.eq(sampleBytesWithLeadingZeros, roundtrip(sampleBytesWithLeadingZeros))).ok()
		expect(bytes.eq(new Uint8Array([]), roundtrip(new Uint8Array([])))).ok()
	}
}

function testNumbers(util: NumberUtil) {
	return {
		positive: async() => {
			const original = 123456789
			const string = util.fromInteger(original)
			const recreated = util.toInteger(string)
			expect(original).is(recreated)
			expect(util.toInteger("")).is(0)
		},
		negative: async() => {
			const original = -123456789
			const string = util.fromInteger(original)
			const recreated = util.toInteger(string)
			expect(original).is(recreated)
			expect(util.toInteger("")).is(0)
		},
	}
}

function testBoth(util: ByteUtil & NumberUtil) {
	return {
		bytes: testBytes(util),
		numbers: testNumbers(util),
	}
}

function testCompat(alpha: ByteUtil, bravo: ByteUtil) {
	return async() => {
		expect(alpha.fromBytes(sampleBytes))
			.is(bravo.fromBytes(sampleBytes))
	}
}

export default Science.suite({
	bytename,
	thumbprint,

	"base58": testBytes(base58),
	"base64": testBytes(base64),
	"base64url": testBytes(base64url),
	"hex": testBytes(hex),

	"txt": test(async() => {
		const original = `build or die. 💻>☠️ 命火工`
		const bytes = txt.toBytes(original)
		const recreated = txt.fromBytes(bytes)
		expect(original).is(recreated)
	}),

	"baseX": Science.suite({
		lexicons: Science.suite(
			obmap(BaseX.lexicons, lex => testBoth(new BaseX(lex)))
		),

		compat: Science.suite({
			"hex": testCompat(hex, new BaseX(BaseX.lexicons.hex)),
			"base64": testCompat(base64, new BaseX(BaseX.lexicons.base64)),
			"base64url": testCompat(base64url, new BaseX(BaseX.lexicons.base64url)),
		}),

		"base64 has padding": test(async() => {
			const s = new BaseX(BaseX.lexicons.base64).fromBytes(sampleBytes)
			expect(s.endsWith("=")).ok()
		}),

		"antagonistic base64 positive integer": test(async() => {
			const base64url = new BaseX(BaseX.lexicons.base64url)
			expect(base64url.toInteger(base64url.fromInteger(62))).is(62)
			expect(base64url.toInteger(base64url.fromInteger(4030))).is(4030)
		}),

		"hex accepts uppercase": test(async() => {
			const bytes = hex.toBytes("BEEF")
			expect(bytes[0]).is(0xBE)
			expect(bytes[1]).is(0xEF)
		}),

		"instances are directly invocable": test(async() => {
			expect(hex(new Uint8Array([0xBE, 0xEF]))).is("beef")
			expect(hex instanceof BaseX).ok()
		}),
	}),
})
