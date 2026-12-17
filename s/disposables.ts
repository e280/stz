
/** @deprecated switch to native DisposableStack or scope. */
export function disposables(...things: {dispose: () => void}[]) {
	return () => {
		for (const thing of things)
			thing.dispose()
	}
}

