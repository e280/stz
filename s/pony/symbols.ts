
/// <reference lib="esnext.disposable" preserve="true" />

if (Symbol.dispose === undefined)
	Object.defineProperty(Symbol, "dispose", {value: Symbol.for("Symbol.dispose")})

if (Symbol.asyncDispose === undefined)
	Object.defineProperty(Symbol, "asyncDispose", {value: Symbol.for("Symbol.asyncDispose")})

