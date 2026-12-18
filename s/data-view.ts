
export function dataView(data: ArrayBufferView) {
	return new DataView(data.buffer, data.byteOffset, data.byteLength)
}

