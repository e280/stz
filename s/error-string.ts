
export function errorString(error: unknown, fallback = "error"): string {
	if (typeof error === "string") return error
	else if (Error.isError(error)) return `${error.name}: ${error.message}`
	else return fallback
}

