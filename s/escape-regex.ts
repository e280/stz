
/** @deprecated use native `RegExp.escape` instead. */
export function escapeRegex(subject: string) {
	return subject.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
}

