
# `@e280/stz` changelog
- 🟥 breaking change.
- 🔶 deprecation or possible breaking change.
- 🍏 harmless addition, fix, or enhancement.



<br/>

## v0.5

### v0.5.0
- 🟥 upgrade to es2026 and typescript 7.1.
    - stz now assumes your environment supports `Symbol.dispose`, `DisposableStack`, and other es2026 features.
    - evergreen browsers. minimum node version `24`.
- 🟥 completely redesign resource management around javascript's explicit resource management standard (`using` and `await using`).
    - 🟥 remove the old scope system (`Scope`, `Scoped`, `scoped`, and `Trash`).
    - 🟥 require native support for the new disposal facilities (stz does not provide polyfills or ponyfills).
    - 🍏 introduce `off(fn)` and the `Off` type, for making ordinary cleanup fns into proper disposables without mutating the original fn.
    - 🍏 integrate disposable support into `ev`, `cycle`, `subby`, and `pubby`.
    - 🍏 introduce `scope` and `asyncScope`, thin callable wrappers around native `DisposableStack` and `AsyncDisposableStack`.
        - directly invoke a scope as shorthand for its `.use()` method.
        - expose the full native stack api.
        - `.move()` transfers ownership and returns another callable scope.
        ```ts
        using use = scope()
        use(ev(window, {resize: onResize}))
        use(onChange(fn))
        use.defer(() => console.log("goodbye"))
        ```
    - 🔶 deprecate `disposer`, `Disposer`, `Disposable` (our old type), and `disposables`, in favor of native disposable facilities.
- 🟥 delete previously deprecated stuff.
    - `count2d` -> `grid`
    - `dataViewFrom` -> `dataView`
    - `happy`, `sad` -> `isHappy`, `isSad`
    - `is` namespace -> direct fns like `isNumber`, `isString`, etc.
    - `deep` namespace -> direct fns like `deepEqual`, `deepFreeze`, etc.
    - `time` namespace -> direct time fns.
    - `ob`, `obMap`, `obFilter` -> `obmap`, `obfilter`
    - `sub`, `pub`, `xub`, and their associated types -> `subby`, `pubby`, and their associated types.
- 🟥 migrate `Rollerstat` to `subby`.
    - `.on` is now just a subscription fn, without the old pubsub facilities attached.
- 🟥 simplify `mulberry` signature to `mulberry(...entropy)`.
    - 🚨 **single-number seeds now produce different random sequences!**
    - accepts any number of strings and numbers.
    - all entropy is now processed through `hash32`.
    - `mulberry()` is now deterministic. use `mulberry(rand32())` for a random seed.
- 🔶 rename time fns (old names are deprecated).
    - `pastSeconds` -> `secondsAgo`
    - `futureSeconds` -> `secondsAhead`
    - likewise for minutes, hours, and days.
- 🔶 deprecate `deepClone` in favor of native `structuredClone` (note their cloning semantics differ).
- 🔶 deprecate `escapeRegex` in favor of native `RegExp.escape`.
- 🍏 enhance `guarantee` to follow native `Map.getOrInsertComputed` semantics while supporting custom `MapLike` structures.
    - pass the key to the factory fn.
    - validate factory fn callability.
    - canonicalize negative-zero keys.
- 🍏 add `canonicalKey` helper for canonicalizing map keys.
- 🍏 upgrade `Bimap` for compatibility with es2026.
    - override `getOrInsert` and `getOrInsertComputed` to maintain bidirectional mappings.
    - fix negative-zero key canonicalization.
- 🍏 overhaul readme documentation.
    - new events and disposables sections.
    - ♻️ examples demonstrating disposable compatibility.
- 🍏 update dependencies.



<br/>

## v0.4

### v0.4.19
- 🍏 add subby `once`.
- 🍏 add subby `clear` (and now `dispose` is an alias).

### v0.4.18
- 🍏 add subby `dispose`.

### v0.4.17
- 🔶 rename `dataViewFrom` to just `dataView`.
- 🍏 document `dataView` in the readme.

### v0.4.16
- 🍏 add type `Lane`.
- 🍏 add readme docs for `lane`.

### v0.4.15
- 🍏 fix `Bimap`.
- 🍏 add readme docs for `Bimap`.

### v0.4.14
- 🍏 add `Bimap`.

### v0.4.13
- 🔶 hotfix `when` behavior to match readme.
- 🍏 add fn `given`.

### v0.4.12
- 🍏 add fn `when`.

### v0.4.11
- 🍏 update deps and readme.

### v0.4.10
- 🍏 update deps and readme.

### v0.4.9
- 🍏 fix `disposer().dispose`, was not exposed.
- 🔶 fix `disposer().disposables` name to correct `disposer().disposable`.

### v0.4.8
- 🍏 rewrite readme.
- 🍏 add `disposable` to `disposer`.
- 🔶 replace `count2d` with `grid`, not using array as param anymore.
- 🔶 deprecate `sub` and `pub` in favor of new `subby` and `pubby`.
- 🔶 rename `obMap` to `obmap`, and `obFilter` to `obfilter`.

### v0.4.7
- 🍏 add new `subby` and `pubby` facilities (fresher alternatives to pub/sub).

### v0.4.6
- 🍏 add 'dispose' fn to disposer's return
- 🍏 export pubsub `Subscriber` type

### v0.4.5
- 🍏 add type `Json`
- 🍏 add `rollerstat.on`
- 🍏 add `rollerstat.length`

### v0.4.4
- 🍏 add class `Rollerstat`
- 🔶 de-namespace all `is` fns (old way is deprecated):
  - 🔶 `is.happy` -> `isHappy`
  - 🔶 `is.number` -> `isNumber`
  - 🔶 `is.boolean` -> `isBoolean`
  - 🔶 ...etc
  - 🔶 also `happy` and `sad` are now `isHappy` and `isSad` respectively.
- 🔶 de-namespace all `deep` fns (old way is deprecated):
  - 🔶 `deep.freeze` -> `deepFreeze`
  - 🔶 `deep.equal` -> `deepEqual`
  - 🔶 `deep.clone` -> `deepClone`
- 🔶 de-namespace all `time` fns (old way is deprecated):
  - 🔶 `time.seconds` -> `seconds`
  - 🔶 `time.minutes` -> `minutes`
  - 🔶 `time.future.seconds` -> `futureSeconds`
  - 🔶 `time.past.seconds` -> `pastSeconds`

### v0.4.3
- 🍏 add fn `disposables`
- 🍏 add fn `arraylimit`
- 🍏 un-deprecate `deferred.promise`, nice for destructuring patterns

### v0.4.2
- 🍏 add new helper fn, `array`.
- 🍏 added new suite of pseudo-random functionality.
    - new `mulberry(123, "terrainChunk", 45, 67)` produces a `Random` fn that gives you a series of 0 to 1 fraction values.
    - this mulberry fn requires a seed number, then any number of salt values (strings or numbers).
    - new `rand32()` fn returns a crypto-random 32 bit unsigned integer (js number).
    - new `hash32()` takes numbers and strings and hashes them together to gives you a u32.
- 🔶 changes to `defer`.
    - 🍏 improve `defer` typings (resolve accepts a PromiseLike).
    - 🔶 deprecated `deferred.promise` -- instead, now just use `deferred` directly, it is literally now a promise.
        ```ts
        const ready = defer<number>()

        // old bad
        await ready.promise

        // new good
        await ready
        ```

### v0.4.1
- 🍏 fix tests

### v0.4.0
- 🟥 deleted all deprecated stuff
- 🟥 reworked `deadline` semantics
  - export `defaultTimeout` which is `60_000`
  - milliseconds `undefined` now means "fallback on defaultTimeout"
  - milliseconds `null` now means "fallback on defaultTimeout"
  - milliseconds `0` means "return a rejected promise with DeadlineError"
  - milliseconds less than 0 or NaN throws a RangeError
  - milliseconds `Infinity` means "never timeout"



<br/>

## v0.3

### v0.3.14
- 🍏 `errorString` will now show the Error object's name and message, like `"Error: an error occurred"`

### v0.3.13
- 🔶 `disposer` now disposes scheduled things in reverse order
- 🍏 add `.own` to `disposer`

### v0.3.12
- 🍏 export MapLike
- 🔶 deprecate `inserts` to rename it to `setEntries`

### v0.3.11
- 🔶 reworked `deadline` semantics
  - deadline milliseconds `0` used to mean "no deadline", now it means "please instantly fail with a DeadlineError"
  - deadline milliseconds `< 0` used to mean "no deadline", now it throws a RangeError (invalid input)
  - deadline milliseconds `undefined` and `null` join `Infinity` to all mean "no deadline"
- 🍏 allow the `deadline` fn to accept either a fn or a promise
- 🍏 update deps

### v0.3.10
- 🍏 update deps

### v0.3.9
- 🔶 okay seriously this time, i reworked the `maybe` naming:
  - 🍏 `getValue` + `gotValue`
  - 🍏 `getProblems` + `gotProblems`
  - 🔶 deprecated `get`, renamed to `getValue`
  - 🔶 deprecated `require`, renamed to `gotValue`
  - 🔶 deprecated `gotYay`, renamed to `gotValue`
  - 🔶 deprecated `problems`, renamed to `getProblems`
  - 🔶 deprecated `gotNay`, renamed to `gotProblems`

### v0.3.8
- 🔶 rename `maybe.require` to `maybe.gotYay`
- 🍏 add `maybe.gotNay`
- 🍏 export direct maybe fns, `isYay`, `isNay`, `gotYay`, `gotNay`

### v0.3.7
- 🍏 promote `happy` and `sad` as top-level exports (previously only under `is` helper)

### v0.3.6
- 🍏 add `Cubby` type

### v0.3.5
- 🍏 add optional limit arg to queue `queue(fn, limit)`
- 🍏 add `lane` fn, that creates queued invocation fn

### v0.3.4
- 🍏 enhance `need` default err message
- 🍏 add `bytes.concat([bytesA, bytesB, bytesC])`

### v0.3.3
- 🔶 rename `needOk` to `gotOk`
- 🔶 rename `needErr` to `gotErr`

### v0.3.2
- 🍏 add optional err string argument to `got` and `need` utilities
- 🍏 update dependencies

### v0.3.1
- 🍏 update dependencies

### v0.3.0
- 🟥 deleted "g" utils: `GMap`, `GSet`, `GWeakMap`, `GPool`, in favor of new "utensils"
- 🍏 add new "utensils"
  - 🍏 basic: `got`
  - 🍏 map: `need`, `guarantee`, `inserts`
  - 🍏 set: `adds`, `deletes`
- 🍏 add `Rand` facility for random-number operations
- 🟥 delete ALL previously `@deprecated` things
  - these renames had occurred
    - `loop` -> `count`
    - `loop2d` -> `count2d`
    - `repeat` -> `cycle`
    - `Bytename` -> `bytename`
    - `ThumbprintData.bytes` -> `ThumbprintData.raw`
    - `ThumbprintData.thumbprint` -> `ThumbprintData.full`
    - `Thumbprint` -> `thumbprint`
    - `Bytes` -> `bytes`
    - `txt.string` -> `txt.fromBytes`
    - `txt.bytes` -> `txt.toBytes`
    - `Time` -> `time`
    - `all` -> `validator`
    - `grabOk` -> `getOk`
  - these encoding utils were replaced
    - `Base58`, see new `base58`
    - `Base64`, see new `base64`
    - `Base64url`, see new `base64url`
    - `Hex`, see new `hex`
  - these things were replaced by newer alternatives
    - `drill`, see `dig`
    - `Hat`, see `Dispenser`



<br/>

## v0.2

### v0.2.36
- 🍏 add handy `gmap.setEntries(entries)` method
- 🍏 add handy `gmap.absorbObject(obj)` method

### v0.2.35
- 🍏 add `dataViewFrom` helper

### v0.2.34
- 🔶 rename `GMap.require` to `GMap.need` (same for GWeakMap)

### v0.2.33
- 🍏 relax `cycle` typings for convenience

### v0.2.32
- 🍏 add `resultify` and `resultifyAsync` fns

### v0.2.31
- 🔶 make err agnostic about error types
- 🔶 rename `grab` to `getOk`
- 🔶 rename `need` to `needOk`
- 🍏 add `getErr` fn
- 🍏 add `needErr` fn
- 🍏 add `attempt` and `attemptAsync` fns for ok/err wrapping
- 🍏 add `errorString` fn

### v0.2.30
- 🍏 fix BaseX utils like hex/base58 to support leading zeros

### v0.2.29
- 🔶 deprecate `drill` in favor of `dig`
- 🍏 add `dig`
- 🍏 add `assert`

### v0.2.28
- 🍏 add ok microlib, `ok`, `err`, `Result`, `need`, `grab`
- 🍏 add `thrown` helper that yoinks the error from a fn

### v0.2.27
- 🍏 update deps

### v0.2.26
- 🔶 deprecate `maybe.all`, renamed to `maybe.validator`

### v0.2.25
- 🍏 add `maybe` validation utility kit
- 🍏 update dependencies

### v0.2.24
- 🍏 make `bytes.eq` constant-time

### v0.2.23
- 🍏 `txt(bytes)` is now an alias for `txt.fromBytes(bytes)`

### v0.2.22
- 🍏 make BaseX instances (like hex, base64, etc) directly invocable via some spooky constructor magic
  - `hex(bytes) // "cd4501"`
- 🍏 hex is now case-insensitive

### v0.2.21
- 🍏 update dependencies and tweak publish workflows

### v0.2.19
- 🍏 update dependencies
- 🍏 tweak publish.yml

### v0.2.18
- 🍏 update dependencies
- 🍏 fix txt.toBytes types

### v0.2.17
- 🍏 update github actions

### v0.2.16
- 🍏 update dependencies

### v0.2.15
- 🍏 add new `all` fn (sugar for `Promise.all`)
- 🍏 document `all` and `concurrent` fns in readme
- 🍏 update dependencies

### v0.2.14
- 🍏 add new `microbounce` fn

### v0.2.13
- 🍏 improve `disposer` types

### v0.2.12
- 🍏 fix pub/sub `.next` type, accepts `fn` param

### v0.2.11
- 🍏 add `toq` file format tool
- 🔶 uncapitalize data utilities (old names deprecated)
  - `Txt` -> `txt`
  - `Bytes` -> `bytes`
  - `Bytename` -> `bytename`
  - `Thumbprint` -> `thumbprint`
  - `Hex` -> `hex`
  - `Base58` -> `base58`
  - `Base64` -> `base64`
  - `Base64url` -> `base64url`
- 🔶 rename parsed ThumbprintData
  - `thumbprint.parse(s).bytes` -> `thumbprint.parse(s).raw`
  - `thumbprint.parse(s).thumbprint` -> `thumbprint.parse(s).full`
- 🔶 rename `Time` to `time`
- 🔶 rename the whole G Crew
  - `MapG` -> `GMap`
  - `SetG` -> `GSet`
  - `WeakMapG` -> `GWeakMap`
  - `PoolG` -> `GPool`

### v0.2.10
- 🍏 update dependencies

### v0.2.9
- 🍏 add `provide` fn

### v0.2.8
- 🔶 deprecate `repeat` renamed to `cycle`
- 🔶 deprecate `loop` renamed to `count`
- 🔶 deprecate `loop2d` renamed to `count2d`
- 🍏 add `collect` fn

### v0.2.7
- 🍏 add tool `untab` for de-tabbing template strings blocks

### v0.2.6
- 🍏 add utility types `First`, `DropFirst`, `DropFirstParam`
- 🍏 add SetG clear returns this

### v0.2.5
- 🍏 improve dispenser's types

### v0.2.4
- 🍏 `disposer.schedule` returns the disposer

### v0.2.3
- 🍏 add tool `disposer`

### v0.2.2
- 🍏 add SetG `.array()` method

### v0.2.1
- 🔶 deprecate `Hat` in favor of new `Dispenser`
- 🍏 add new `Dispenser` tool, better than `Hat`

### v0.2.0
- 🟥 rename `is.set` to `is.happy`
- 🟥 rename `is.unset` to `is.sad`
- 🟥 pubsub changes
  - 🟥 change `xub`, pubsub facilities object (used to return a tuple)
  - 🍏 add new `.publish` which is a normal publisher fn without the xub facilities
  - 🍏 add new `.subscribe` which is a normal subscriber fn without the xub facilities
  - 🍏 add `fn` to `.next(fn)`
- 🍏 add new `WeakMapG` tool, like MapG but for WeakMap
- 🍏 add `range` fn



<br/>

## v0.1

### v0.1.3
- 🍏 add `pipe(x).line(fn1, fn2, fn3)`

### v0.1.2
- 🍏 export `SetG` (whoops forgot it last version lol)

### v0.1.1
- 🍏 export `obMap` and `obFilter` (slightly more performant than `ob.map` forms)
- 🍏 add `SetG` concept similar to `MapG` but for sets

### v0.1.0
- 🍏 moving to version range that allows non-breaking patches
- 🍏 update dependencies
- 🍏 add back the 'ol `Pipe.with` alias for `pipe` (why not)



<br/>

## v0.0

### v0.0.0
- 🍏 first real release

### v0.0.0-39
- 🍏 fix scope keepConstructor types
- 🍏 add new helper fn `denew`
- 🍏 add new type helper `Ctor` (perhaps replaces `Constructor`?)

### v0.0.0-38
- 🟥 rename `Scope` methods (now use add/stow/scoped/keep)

### v0.0.0-37
- 🍏 add new `Scope` tool to maybe replace `Trash`

### v0.0.0-36
- 🍏 add `Constructor<T>` type
- 🍏 add templating stuff `templateParts`, `TemplateParts`, `templateString`
- 🟥 pipe changes
  - replace `Pipe.with` with just `pipe` fn
  - rename `PipeFun` to `Piper`

### v0.0.0-35
- 🟥 change `MapG` behavior!
  - old and bad: `require` and `guarantee` used to consider `undefined` the same as the map not having the value
  - new and good: now `undefined` is a valid value (we are checking `map.has` to check if the key is set, regardless of value)

### v0.0.0-34
- 🍏 update dependencies, and readme

### v0.0.0-33
- 🍏 add readme bit for `debounce`
- 🍏 add more data utils to readme, like Hex, Base64, etc

### v0.0.0-32
- 🍏 fix readme examples and emojis

### v0.0.0-31
- 🟥 `deadline` removed `message` argument  
  old bad:
  ```ts
  deadline(ms, message, fn)
  ```
  new good:
  ```ts
  deadline(ms, fn)
  ```
  if you really need to customize message:
  ```ts
  deadline(ms, fn).catch(err => {
    if (err instanceof DeadlineError)
      err.message = "my custom deadline error message"
    throw err
  })
  ```

### v0.0.0-30
- 🍏 add `queue` fn

### v0.0.0-29
- 🟥 rename `sub().once()` to `sub().next()`
- 🟥 replace `repeatly` with simpler `repeat` fn
  - recommended to use `nap` inside the repeat fn
- 🍏 add `once` tool
- 🍏 add `ev` tool

### v0.0.0-28
- 🍏 add Time util
- 🍏 add repeatly
- 🍏 fix base64 negative integers

### v0.0.0-21
- 🍏 add `BaseX` utility with arbitrary lexicon
  - can replace Hex, Base64, Base64, etc
  - has many lexicons available in `BaseX.lexicons`
  - use it like `const base62 = new BaseX(BaseX.lexicons.base62)`
- 🟥 mass renames in data utils
  - `Hex.string` renamed to `Hex.fromBytes`
  - `Hex.bytes` renamed to `Hex.toBytes`
  - equivalent renames in `Txt`, `Base58`, `Base64`, `Base64url`

### v0.0.0-19
- 🟥 rename `deferPromise` to `defer`
  - and thus `DeferredPromise` to `Deferred`
- 🟥 renames for `is`
  - `is.available` -> `is.set`
  - `is.unavailable` -> `is.unset`
- 🟥 deleted deprecated Bytename fns (string/bytes/hex)
  - use `fromBytes` etc, you'll figure it out

### v0.0.0-18
- 🟥 rework `Thumbprint` AGAIN (i'm going insane)
  - changed names of options that nobody will use
  - `preview` is the bytename part of default 8 bytes
  - `sigil` is the bytename part of default 4 bytes

### v0.0.0-17
- 🟥 adjust `Thumbprint` to use 6-byte sigils by default, hah

### v0.0.0-16
- 🟥 adjust `Thumbprint` to use 8-byte sigils by default

### v0.0.0-15
- 🔶 Bytename deprecations
  - `.string` renamed to `.fromBytes`
  - `.bytes` renamed to `.toBytes`
  - `.hex` renamed to `.fromHex`

### v0.0.0-14
- 🟥 replace `Thumbprint.hexsigil` with `Thumbprint.sigil.fromHex`

### v0.0.0-13
- 🟥 rework `Thumbprint` fn names, expose more functionality

### v0.0.0-12
- 🟥 rename `Badge` to `Thumbprint`, rename the options

### v0.0.0-6
- 🟥 totally rework Bytename and Badge
  - bytename now defaults to wordSeparator "."

### v0.0.0-0
- 🍏 first release

