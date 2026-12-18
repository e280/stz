
# 🏂 `@e280/stz`
> *my typescript everyday carry.*

---

> ### 🚧 this is prerelease documentation.
> - you can install the old stable version with `npm i @e280/stz@0.4` and [read its docs](https://github.com/e280/stz/tree/v0.4.19).
> - otherwise, continue reading this document for the experimental v0.5.

---

environment-agnostic zero-dependency tools and utilities.  
for evergreen browsers or node 24+. by https://e280.org/

🍴 [**utensils**](#utensils)  
⏳ [**async/fns**](#async)  
📣 [**events**](#events)  
♻️ [**disposables**](#disposables)  
🎲 [**rand**](#rand)  
✅ [**ok, err, result**](#ok)  
🧬 [**hex and more**](#hex)  



<br/>

- install stz like this:
    ```sh
    npm i @e280/stz@next
    ```
- import stz things like this:
    ```ts
    import {got} from "@e280/stz"
    ```



<br/><a id="utensils"></a>

## 🍴 utensils

- **got** — throw an error if the value is null or undefined.
    ```ts
    const value = got(nullableValue)
    ```
- **need** — return a Map value, or throw an error if missing.
    ```ts
    const value = need(map, "my_key")
    ```
- **guarantee** — get-or-create a Map value.  
    > it's like `map.getOrInsertComputed` but works on map-like objects with has/get/set methods.
    ```ts
    const value = guarantee(map, "my_key", () => 123)
    ```
- **setEntries** — set many Map entries at once.
    ```ts
    setEntries(map, [["my_key1", 123], ["my_key2", 234]])
    ```
- **Bimap** — like a normal map, but `keyOf` makes it double-sided.  
    > values need to be unique, just like the keys.
    ```ts
    const labels = new Bimap<number, string>()
    labels.set(1, "alpha")
    labels.set(2, "bravo")

    // it's a normal map.
    labels.get(1) // "alpha"

    // but it also has this 'keyOf' method.
    labels.keyOf("alpha") // 1
    ```
- **when** — do something when a thing is truthy.
    ```ts
    when(map.size > 10, () => console.log(map))
    ```
- **given** — do something when a thing is not null nor undefined.
    ```ts
    given(map.get(id), item => console.log(item))
    ```
- **count** — iterate numbers.
    ```ts
    for (const i of count(4))
      console.log(i)
    ```
- **grid** — iterate columns and rows.
    ```ts
    for (const [x, y] of grid(2, 4))
      console.log(x, y)
    ```
- **arraylimit** — limit array length by dropping oldest.
    ```ts
    const trimmed = arraylimit(["a", "b", "c", "d"], 2)
      // ["c", "d"]
      // returns new array if trimming happens,
      // otherwise returns the same array unchanged.
    ```
- **pipe** — run data through several fns.
    ```ts
    const result = pipe(rawData)
      .to(parse)
      .to(validate)
      .to(normalize)
      .done()
    ```
- **obmap** — map over object entries.
    ```ts
    const alpha = {alpha: 1, bravo: 2, charlie: 3}
    ```
    ```ts
    obmap(alpha, n => n * 10)
      // {alpha: 10, bravo: 20, charlie: 30}
    ```
- **obfilter** — filter object entries.
    ```ts
    obfilter(alpha, n => n > 1)
      // {bravo: 2, charlie: 3}
    ```
- **deepFreeze** — recursively Object.freeze an object tree.
    ```ts
    const freezie = deepFreeze({alpha: 123})

    freezie.alpha = 5 // throws error
    ```
- **deepEqual** — check if two object trees have the same primitive values.
    ```ts
    deepEqual({alpha: 123}, {alpha: 123})
      // true
    ```
- **isHappy** — check the identity of things with proper type guards.
    ```ts
    isHappy(0) // true if not null nor undefined.
    isSad(undefined) // true if null or undefined.
    isBoolean(true) // true
    isNumber(123) // true
    isString("hello") // true
    isBigint(123n) // true
    isArray([]) // true
    isObject({}) // true
    isFn(() => {}) // true
    isSymbol(Symbol()) // true
    ```
- **seconds** — durations and timestamps.  
    durations:
    ```ts
    seconds(1) // 1000
    minutes(1)
    hours(1)
    days(1)
    ```
    timestamps in the future:
    ```ts
    secondsAhead(1)
    minutesAhead(1)
    hoursAhead(1)
    daysAhead(1)
    ```
    timestamps in the past:
    ```ts
    secondsAgo(1)
    minutesAgo(1)
    hoursAgo(1)
    daysAgo(1)
    ```



<br/><a id="async"></a>

## ⏳ async/fns

- **nap** — return a promise that resolves later.
    ```ts
    await nap(1000) // sleep for one second.
    ```
- **cycle** — repeatedly call the fn back-to-back.
    ```ts
    const stop = cycle(async() => {
      console.log("hello!", Date.now())
      await nap(1000) // once per second.
    })
    ```
    ```ts
    stop() // cancel the cycle.
    ```
    ```ts
    // ♻️ disposable.
    using stop = cycle(myFn)
    ```
- **concurrent** — await a group of named promises.
    ```ts
    const {user, settings} = await concurrent({
      user: myFetchUser(),
      settings: myFetchSettings(),
    })
    ```
- **defer** — a promise you can resolve/reject from outside.
    ```ts
    const ready = defer<string>()

    ready.resolve("hello")

    await ready
      // "hello"
    ```
    ```ts
    ready.reject(new Error("rejected"))
    ```
- **collect** — async iterable to array.
    ```ts
    const entries = await collect(kv.entries())
    ```
- **once** — only execute the fn one time.
    ```ts
    const init = once(() => connect())
    init()
    init() // doesn't initialize twice.
    ```
- **queue** — make async fn calls work one-at-a-time.
    ```ts
    const save = queue(async(myData: string) => myWriteData(myData))

    await Promise.all([save("a"), save("b"), save("c")])
      // actually executes sequentially.
    ```
- **lane** — make a one-at-a-time machine that can execute any async fn.
    ```ts
    const mutex = lane()

    await Promise.all([
      mutex(async() => writeMyData("a")),
      mutex(async() => writeMyData("b")),
      mutex(async() => writeMyData("c")),
    ]) // executes jobs sequentially.
    ```
- **deadline** — add an expiry timeout.
    ```ts
    const connection = await deadline(10_000, connect)
      // throw DeadlineError after 10s unless connect resolves.
      // connect can be a promise or an async fn.
    ```
- **debounce** — dedupe calls over time.
    ```ts
    const search = debounce(250, async(s: string) => query(s))

    search("l")
    search("lo")
    await search("lol") // last one actually runs.
    ```
- **microbounce** — dedupe calls in this microtask.
    ```ts
    let count = 0
    const run = microbounce(() => count++)

    const done = run()
    run()
    run()

    await done
    count // 1
    ```



<br/><a id="events"></a>

## 📣 events

- **subby** — create a subscriber fn.
    ```ts
    const on = subby<[number]>()
    ```
    ```ts
    const off = on(x => console.log(x))
    ```
    ```ts
    on.publish(123)
      // 123
    ```
    ```ts
    off() // stop listening.
    ```
- **pubby** — create a publisher fn.
    ```ts
    const publish = pubby<[number]>()
    ```
    ```ts
    const off = publish.on(x => console.log(x))
    ```
    ```ts
    publish(123)
      // 123
    ```
    ```ts
    off() // stop listening.
    ```
- 🧙‍♂️ `subby` and `pubby` give you the same goody-bag.
    ```ts
    // limited 'on' and 'publish' fns without whole toolkit.
    const {on, publish} = subby()
    ```
    ```ts
    const {publishAsync} = subby<[number]>()

    await publishAsync(123)
      // awaits every listener (they can be async).
    ```
    ```ts
    const [value] = await on.next() // wait for the next publish.
      // value is 123
    ```
    ```ts
    on.set.size // direct access to the set of listeners.
    ```
- `subby`, `pubby`, and the `off` fns are all proper disposables.
    ```ts
    // ♻️ disposable.
    using on = subby()
    using off = on(myFn)
    ```
- **ev** — event listeners.  
    > uses `addEventListener` and `removeEventListener`.
    ```ts
    import {ev} from "@e280/stz"

    const off = ev(window, {
	    keydown: event => console.log(event),
	    keyup: event => console.log(event),
    })

    off() // removes both listeners
    ```
    ```ts
    // ♻️ disposable.
    using off = ev(window, myListeners)
    ```



<br/><a id="disposables"></a>

## ♻️ disposables

- **off** — make a proper disposable from a simple dispose fn.
    ```ts
    using fn = off(() => myDispose())
    ```
    ```ts
    // now these two forms are equivalent:
    fn()
    fn[Symbol.dispose]()
    ```
- **scope** — a `DisposableStack` which is also a directly-callable `use` fn.  
    ```ts
    import {scope} from "@e280/stz"
    ```
    ```ts
    function setupMyStuff() {

      // create the scope.
      using use = scope()

      // collect disposable resources.
      use(cycle(myGameloop))
      use(ev(window, myListeners))
      use(onChange(myFn))

      // pass the disposal responsibility to the caller.
      return use.move()
    }
    ```
- **asyncScope** — same as `scope` but for `AsyncDisposableStack`.  
    ```ts
    import {asyncScope} from "@e280/stz"
    ```
    ```ts
    async function setupMyStuff() {
      await using use = asyncScope()

      // collect disposable resources.
      use(cycle(myGameloop))

      use.defer(async() => {
        await disconnect()
      })

      return use.move()
    }
    ```



<br/><a id="rand"></a>

## 🎲 rand

- **Rand** — random utility.
    ```ts
    const rand = new Rand(Math.random)
    ```
    ```ts
    const rand = new Rand(mulberry(123))
      // seeded pseudo-random number generator
    ```
    ```ts
    rand.u32() // get a random unsigned 32-bit integer.
      // 3286174905

    rand.roll(0.25) // 25% chance of true.
      // false

    rand.range(10, 20) // random float between two numbers.
      // 14.8591238

    rand.integerRange(1, 6) // inclusive integer range.
      // 4

    rand.index(7) // given array length, pick an array index.
      // 5

    rand.pick(["a", "b", "c"]) // pick your poison.
      // "c"

    rand.select(2, ["a", "b", "c"]) // pick multiple.
      // ["a", "c"]

    rand.yoink(["a", "b", "c"]) // remove and return one array element.
      // "a"

    rand.extract(2, ["a", "b", "c"]) // yoink multiple.
      // ["b", "c"]

    rand.shuffle(["a", "b", "c"]) // random-sort array in-place.
      // ["c", "a", "b"]
    ```
- **mulberry** — seeded pseudo-random number generator.
    ```ts
    const random = mulberry(123)

    random()
      // 0.4031463374849409

    random()
      // 0.8645906527526677
    ```
    ```ts
    // seed a number generator with some assorted entropy.
    mulberry("terrain", "noise", 123)
    ```
- **rand32** — crypto-random unsigned 32-bit integer.
    ```ts
    rand32()
      // 3948271056
    ```
- **hash32** — mix entropy into a 32-bit integer (fast, non-cryptographic).
    ```ts
    hash32(123, "hello", 234, "world")
      // 1012994381
    ```



<br/><a id="ok"></a>

## ✅ ok, err, result
- **ok** — `Ok<Value>` — indicate success.
    ```ts
    ok(123)
      // {ok: true, value: 123}
    ```
- **err** — `Err<E>` — indicate failure.
    ```ts
    err("fail")
      // {ok: false, error: "fail"}
    ```
- `Result<Value, E>` — indicate something might succeed or fail.
    ```ts
    let result: Result<number, "fail"> = ok(123)

    result = err("fail")
    ```
- **getOk/getErr** — get the value, or `undefined`.
    ```ts
    getOk(ok(123)) // 123
    getOk(err("fail")) // undefined

    getErr(ok(123)) // undefined
    getErr(err("fail")) // "fail"
    ```
- **gotOk/gotErr** — get the value, or throw.
    ```ts
    gotOk(ok(123)) // 123
    gotOk(err("fail")) // throws Error("fail")

    gotErr(ok(123)) // throws error
    gotErr(err("fail")) // "fail"
    ```



<br/><a id="hex"></a>

## 🧬 hex and more
- **hex** — encode/decode hexadecimal data.
    ```ts
    hex(bytes) // encode Uint8Array bytes to string.
    hex.toBytes(string) // decode string to bytes.
    hex.toInteger(string) // decode string as integer.
    hex.fromInteger(n) // encode integer as a string.
    hex.random(32) // generate random encoded string, 32 bytes.
    ```
    ```ts
    // we have more than just hex.
    hex(bytes) // string
    base2(bytes) // string
    base36(bytes) // string
    base58(bytes) // string
    base62(bytes) // string
    base64(bytes) // string
    base64url(bytes) // string
    ```
- **txt** — text data.
    ```ts
    txt(bytes) // convert utf8 bytes to string.
    txt.toBytes("hello") // convert string to utf8 bytes.
    ```
- **bytes** — uint8array utilities.
    ```ts
    bytes.eq(bytesA, bytesB) // true if they're equal.
    bytes.random(32) // get 32 crypto-random bytes.
    ```
- **dataView** — make a DataView that matches the offset of a typed array.
    ```ts
    dataView(new Uint8Array([0, 1, 2, 3, 4]))
    ```



<br/><br/>

🧑‍💻 *https://e280.org/*

