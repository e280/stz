
export class SuppressError extends Error {
	constructor(
		public error: unknown,
		public suppressed: unknown,
	) {
		super("An error was suppressed during disposal.")
		this.name = "PonySuppressedError"
	}
}

