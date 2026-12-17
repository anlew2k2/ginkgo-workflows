# Node.js Code Convention (fixed skill)

Applies to: new and changed Node.js or TypeScript back-end code in this run — how the code is written. Skip it when the change has no such code. The repository's own rules come first where they keep correctness, safety and compatibility; record any departure from this skill with its reason. In a review, cite the section a finding rests on; a broken mandatory rule is `blocking`. For the practice it covers, this fixed skill replaces any installed skill of the same kind.

Source: Node.js Code Convention, foundation version 1.0.

## Purpose

Define language-level conventions for Node.js and TypeScript backend code so that new and modified code is type-safe, handles asynchrony and errors correctly, manages runtime resources, and reads consistently.

## Scope

Handwritten Node.js code in JavaScript or TypeScript: types, async functions and promises, errors, module systems and imports, naming and style, event-loop, stream, and process behavior, and unit-test technique.

## Non-goals

Use this foundation independently for JavaScript and TypeScript mechanics. Node runtime rules apply where Node executes the code. Generic TypeScript rules apply to typed inputs and APIs independently of the host. Package layout, browser UI behavior and review execution are separate concerns.

## Core principles

- Make invalid states unrepresentable in types and validate untrusted data at runtime at the boundary.
- Every promise is awaited, returned, or deliberately handled; no asynchronous failure goes unobserved.
- Errors are `Error` objects that carry their cause; failures are never silently swallowed.
- Keep request-path work within the event-loop and resource budget.
- Follow the repository's compiler, linter, and formatter configuration; these conventions fill gaps.

## Mandatory rules

- `NODE-TYPE-001` — No `any` or unchecked type assertions on untrusted data; validate it at runtime.
- `NODE-TYPE-002` — Strict compiler settings are not weakened to make code compile.
- `NODE-ASYNC-001` — No floating promises.
- `NODE-ASYNC-002` — Unhandled rejections are never ignored; the process treats them as fatal or reports and handles them deliberately.
- `NODE-ASYNC-004` — Long-running or cancellable operations accept and honor an `AbortSignal` where the API supports it.
- `NODE-ERR-001` — Throw and reject only `Error` instances.
- `NODE-ERR-002` — Wrapped errors preserve the original through `cause`.
- `NODE-ERR-003` — Errors are not swallowed by empty or logging-only catch blocks on paths whose outcome callers rely on.
- `NODE-MOD-001` — Load each module according to its declared runtime format and supported resolution, including explicit interop.
- `NODE-RT-001` — No synchronous blocking I/O or CPU-heavy work on request paths.
- `NODE-RT-002` — Streams respect backpressure and are destroyed on error.
- `NODE-RT-003` — Servers handle `SIGTERM` by stopping intake and draining before exit.

## Recommended practices

- Prefer discriminated unions and `unknown` plus narrowing over broad types (`NODE-TYPE-003`).
- Run independent awaits concurrently with `Promise.all`/`Promise.allSettled` and bound fan-out (`NODE-ASYNC-003`).
- Use domain error subclasses with stable `code` properties for callers to branch on (`NODE-ERR-004`).
- Use `node:` prefixes for built-ins and keep side-effect imports explicit and ordered (`NODE-MOD-002`, `NODE-MOD-003`).
- Use repository-compatible identifier naming (`NODE-STYLE-001`).

## Applicability and exceptions

Apply to new and modified handwritten Node.js code. Resolve the supported Node versions, package format, actual loader and compiler configuration. Apply existing repository style choices and keep existing type safety. Treat a runtime guarantee or required behavior as mandatory, and stylistic recommendations as defaults. Generated code is exempt. Scripts and one-off tooling may use synchronous APIs (`NODE-RT-001` exception) when they are not on a request path. A documented exception must name the rule and reason.

## Sections

| File | Subjects | Load when |
| --- | --- | --- |
| typescript-types.md | `any`, assertions, runtime validation, strictness, unions | Writing or reviewing typed code or boundary parsing |
| async-and-promises.md | Floating promises, unhandled rejections, concurrent vs sequential awaits, `AbortSignal` | Any asynchronous code |
| errors.md | Error objects, `cause`, subclasses and codes, catch discipline | Throwing, wrapping, or catching errors |
| modules-and-imports.md | ESM/CommonJS, `node:` imports, side-effect imports, cycles | Adding modules or imports |
| naming-and-style.md | Naming, equality, nullish handling, immutability | Any code change |
| runtime-and-resources.md | Event loop, streams and backpressure, timers, process signals | I/O, streams, servers, workers |
| testing.md | Test runner usage, async tests, fakes, timers | Writing or changing tests |

## Verification

Use the repository's installed type checker, diagnostic lint command and targeted tests. Run the real entry point under the supported Node runtime for module or loader changes. For commands with uncertain side effects, use an isolated copy or identify the check as unavailable. See testing for runtime, verification and write boundaries.

## TypeScript Types

#### NODE-TYPE-001 — Validate untrusted data at runtime

- **Modality** Mandatory
- **Applicability** External values crossing into typed application code, including `JSON.parse` results and environment input.
- **Rule** Data from requests, messages, files, environment variables, databases, or third-party APIs is typed `unknown` (or parsed by a schema validator) and validated before use. Do not use `any`, `as T`, or non-null assertions (`!`) to treat it as trusted.
- **Rationale** TypeScript types are erased at runtime; an assertion on untrusted data turns a malformed input into a crash or logic error far from the boundary.
- **Failure** `const body = req.body as CreateOrder;` followed by `body.items.map(...)`.
- **Valid** `const body = CreateOrderSchema.parse(req.body);` (zod or equivalent) or a hand-written type guard.
- **Exceptions** Values already validated by a typed framework layer whose guarantee is documented.
- **Verification** Search the diff for `as `, `any`, and `!` on boundary data; check each boundary has a validator.

#### NODE-TYPE-002 — Do not weaken compiler strictness

- **Modality** Mandatory
- **Applicability** TypeScript configuration changes and newly introduced suppressions.
- **Rule** Do not disable `strict`, `noImplicitAny`, `strictNullChecks`, or similar options, and do not add `// @ts-ignore` or `// @ts-expect-error` to silence a real type error.
- **Rationale** Each weakening hides a class of runtime defects across the codebase.
- **Failure** Adding `"strictNullChecks": false` to make a change compile.
- **Valid** Narrow the type or fix the value flow.
- **Exceptions** Negative type tests and a documented, narrow workaround for a demonstrated third-party typing defect. Verify the precise failing expression so a different error cannot make the negative test pass. Touched code in a non-strict repository keeps or improves its existing guarantees without requiring a repository-wide migration.
- **Verification** Diff `tsconfig*.json`; search for new suppression comments.

#### NODE-TYPE-003 — Model states with discriminated unions

- **Modality** Recommended
- **Applicability** Types that represent distinct domain or result states.
- **Rule** Represent alternative states with discriminated unions and exhaustive `switch` checks (`never` in the default branch) rather than optional fields that may combine invalidly.
- **Rationale** Optional-field bags allow impossible combinations; exhaustive checks make adding a state a compile error at every unhandled site.
- **Failure** `{ status: string; error?: string; data?: Order }`.
- **Valid** `type Result = { ok: true; data: Order } | { ok: false; error: AppError }`.
- **Exceptions** Wire formats that must stay flat; map at the boundary.
- **Verification** Inspect new types for state combinations; compile with exhaustive checks.

#### NODE-TYPE-004 — Prefer precise types over broad ones

- **Modality** Recommended
- **Applicability** Exported typed contracts and shared data structures.
- **Rule** Prefer literal unions, `readonly` arrays and properties for data not meant to change, and explicit return types on exported functions.
- **Rationale** Precise types document intent and catch misuse at compile time. Explicit exported return types constrain accidental API changes. `readonly` is shallow and compile-time only. Treating it as a runtime freeze loses ownership guarantees.
- **Failure** Exported function returning an inferred object whose shape changes with an internal edit.
- **Valid** `export function totals(items: readonly Item[]): Totals`.
- **Exceptions** Local helpers may rely on inference.
- **Verification** Inspect exported signatures.

#### NODE-TYPE-005 — Keep absence and explicit values distinct

- **Modality** Mandatory
- **Rule** Preserve required distinctions among missing properties, explicit undefined, null and falsy values. Validate the declared input domain before constructing the typed value.
- **Applicability** Patch/update payloads, environment/config parsing and any caller contract that gives absence a meaning.
- **Rationale** Accessing a missing property returns undefined, while the property can be present with undefined. JSON omits undefined object properties but preserves null and false. Type annotations and `satisfies` do not parse input.
- **Failure** `const enabled = input.enabled || true` when explicit false disables a feature, or casting parsed JSON to a patch interface.
- **Valid** Check ownership if omission matters (`Object.hasOwn(input, 'enabled')` on supported runtimes), validate the present value, and map it to preserve the contract. Use `??` only when the contract treats null and undefined alike. Consider `exactOptionalPropertyTypes` where the compiler configuration already supports the desired distinction.
- **Exceptions** Some APIs intentionally normalize all missing/null values to a single value. Record and test that behavior.
- **Verification** Run table-driven cases for missing, undefined where representable, null, false, an invalid type and valid values. Assert the final call or serialized representation, not merely the static type.

## Async Functions and Promises

#### NODE-ASYNC-001 — No floating promises

- **Modality** Mandatory
- **Applicability** Promise-returning calls and callbacks crossing a synchronous runner or event API.
- **Rule** Every promise has an owner that observes rejection and completion where the operation depends on it. Await it, return it to a caller that observes it, or observe the aggregate. Detached work has explicit lifecycle and a non-failing terminal handler. `void job()` discards the value and leaves the rejection unhandled. A throwing or rejecting `.catch` creates a new rejected promise.
- **Rationale** An unobserved promise loses errors, races with the caller's completion, and may run after the request or test ended.
- **Failure** `repository.save(order);` inside an `async` handler without `await`.
- **Valid** `await repository.save(order);` or `void audit.record(event).catch(reportAuditFailure);` for explicitly best-effort work where the terminal reporter cannot throw or return a rejection.
- **Exceptions** None without explicit handling.
- **Verification** typescript-eslint `no-floating-promises` and `no-misused-promises`. Inspect `forEach(async ...)`, timers and event listeners that do not await return values. For a caller that promises durable completion, reject or await dependency failures before reporting success.

#### NODE-ASYNC-002 — Unhandled rejections are failures

- **Modality** Mandatory
- **Applicability** Process startup, runtime configuration and global handlers.
- **Rule** Do not install handlers that silently ignore `unhandledRejection` or `uncaughtException`, and do not run with `--unhandled-rejections=warn`/`none` to hide failures. Use the default fatal handling, optionally observing with `uncaughtExceptionMonitor`, or explicitly terminate nonzero. After `uncaughtException`, limit handlers to synchronous emergency cleanup and shutdown. Keep routine graceful draining for managed signals or handled application failures.
- **Rationale** Since Node.js 15 the default `throw` mode raises an unhandled rejection as an uncaught exception if there is no `unhandledRejection` listener. A listener changes that behavior. Check actual flags and process hooks.
- **Failure** `process.on('unhandledRejection', () => {})`.
- **Valid** Capture diagnostics with an uncaught exception monitor and let default termination occur. Use an external supervisor.
- **Exceptions** None.
- **Verification** Search for process-level handlers and runtime flags.

#### NODE-ASYNC-003 — Concurrent where independent, bounded where large

- **Modality** Recommended
- **Applicability** Batches, concurrent I/O and independently settling operations.
- **Rule** Await independent operations concurrently (`Promise.all` when all must succeed, `Promise.allSettled` when every outcome is needed and partial results are explicitly interpreted). Keep dependent operations sequential. Bound fan-out over large or unbounded collections before starting tasks. `Promise.all` can reject before siblings finish. It does not cancel them. If you own those tasks, signal cancellation where supported and join them before closing their resources.
- **Rationale** Sequential awaits of independent calls multiply latency; unbounded `Promise.all` over thousands of items exhausts sockets, memory, or downstream capacity.
- **Failure** `for (const id of ids) await fetchUser(id)` for 3 independent calls; `Promise.all(allRows.map(sendEmail))` over 100k rows.
- **Valid** `const [a, b] = await Promise.all([getA(), getB()]);` and a pool of N workers for large batches.
- **Exceptions** Sequential processing required for ordering or rate limits; state the reason.
- **Verification** Inspect loops containing `await` and `Promise.all` over unbounded inputs.

#### NODE-ASYNC-004 — Honor cancellation with AbortSignal

- **Modality** Mandatory
- **Applicability** Cancellable work with an upstream signal or local deadline.
- **Rule** Long-running or cancellable operations accept an `AbortSignal` (or the framework's equivalent) where the underlying APIs support it. Pass the incoming signal through cancellable fetch, timers, streams and child operations. Handle already-aborted signals before registering listeners, use one-shot listeners where appropriate, and remove them on ordinary completion as well. `AbortSignal.timeout(ms)` creates a deadline and `AbortSignal.any([parent, deadline])` combines signals on supported runtimes.
- **Rationale** Without propagation, work continues after the client disconnected or the deadline passed, consuming capacity.
- **Failure** A handler starts a 30-second upstream `fetch` with no signal; the client disconnects after 1 second.
- **Valid** `await fetch(url, { signal })` with the request-scoped signal.
- **Exceptions** An operation that has crossed an irreversible boundary may require separate time-bounded ownership and reconciliation. Abort stops local waiting or work where supported. It says nothing about whether a remote write committed.
- **Verification** Trace signal propagation through new async call chains; test abort behavior.

#### NODE-ASYNC-005 — Do not mix callbacks and promises

- **Modality** Recommended
- **Applicability** Adapters for callback APIs or API migration.
- **Rule** Use promise-based APIs (`node:fs/promises`, `util.promisify`, `events.once`) instead of wrapping callbacks manually; never call a callback and also resolve a promise for the same outcome.
- **Rationale** Mixed styles cause double completion and lost errors.
- **Failure** A function that both returns a promise and invokes a callback argument.
- **Valid** Promise-only API.
- **Exceptions** Public APIs that must keep a callback signature for compatibility.
- **Verification** Inspect new functions for dual completion paths.

#### NODE-ASYNC-006 — Catch a rejection at the boundary that owns it

- **Modality** Mandatory
- **Rule** If a `try/catch` or `finally` owns a downstream asynchronous operation, await its settlement in that scope. A direct returned promise is appropriate when an enclosing scope need not translate its rejection or hold its resources.
- **Applicability** Async adapters that wrap dependency errors, run transaction cleanup, or release an acquired lock or lease.
- **Rationale** `return operation()` returns before an asynchronous rejection reaches the local catch and before the caller sees the eventual result. A local finally can run before the returned promise settles.
- **Failure** `try { return store.save(row); } catch (cause) { throw new Error('save order', { cause }); }` catches a synchronous throw but not a later rejection.
- **Valid** `try { return await store.save(row); } catch (cause) { throw new Error('save order', { cause }); }`
- **Exceptions** A straight-through wrapper with no local error, resource or stack concern can return the promise.
- **Verification** Reject a controlled deferred promise after the adapter starts. Assert translated error identity, cleanup order and no early success.

## Errors

#### NODE-ERR-001 — Throw only Error instances

- **Modality** Mandatory
- **Applicability** New throw and rejection sites, including normalization of third-party failures.
- **Rule** `throw` and `Promise.reject` use `Error` or a subclass, never strings, plain objects, or `undefined`.
- **Rationale** Non-Error values have no stack, break `instanceof` checks, and serialize poorly in logs.
- **Failure** `throw 'not found'`; `reject({ code: 404 })`.
- **Valid** `throw new NotFoundError(`order ${id} not found`)`.
- **Exceptions** None.
- **Verification** ESLint `no-throw-literal` / `prefer-promise-reject-errors`; search the diff.

#### NODE-ERR-002 — Preserve the cause

- **Modality** Mandatory
- **Applicability** Internal error translation and outward-facing error boundaries.
- **Rule** When wrapping an error, pass the original with `new Error(message, { cause })` (or the subclass equivalent). Do not replace the original error with a new message only.
- **Rationale** Replacing the cause loses structured evidence such as the original stack and code.
- **Failure** `catch (e) { throw new Error('save failed') }`.
- **Valid** `catch (e) { throw new PersistenceError('save order failed', { cause: e }) }`.
- **Exceptions** Translate to a safe public error at the trust boundary. Keep appropriate internal diagnostic context without serializing secrets or assuming a runtime logger automatically redacts nested causes.
- **Verification** Inspect catch blocks that rethrow.

#### NODE-ERR-003 — No silent catch blocks

- **Modality** Mandatory
- **Applicability** Error handlers and catches in operations that report outcomes.
- **Rule** A catch block either handles the error (recovery with a defined outcome), translates and rethrows it, or lets it propagate. Empty catches and log-and-continue are forbidden on paths whose outcome callers rely on.
- **Rationale** Swallowed errors turn failures into silent wrong results.
- **Failure** `try { await charge() } catch { /* ignore */ }` before marking the order paid.
- **Valid** Rethrow, or return an explicit failure result the caller must handle.
- **Exceptions** Best-effort side work (for example non-critical metrics) with a comment naming why the outcome is irrelevant.
- **Verification** Inspect every new `catch`.

#### NODE-ERR-004 — Typed domain errors with stable codes

- **Modality** Recommended
- **Applicability** Recoverable classifications used by internal or external callers.
- **Rule** Define error subclasses with a stable `code` (or `name`) for conditions callers branch on, and set `this.name` in the subclass. Callers branch on `instanceof` or `code`, never on message text.
- **Rationale** Messages change; branching on them breaks silently.
- **Failure** `if (err.message.includes('not found'))`.
- **Valid** `if (err instanceof NotFoundError)` or `err.code === 'ORDER_NOT_FOUND'`.
- **Exceptions** Use stable documented fields at library and process boundaries. `instanceof` can fail across realms or multiple copies of a package. A third-party message-only check belongs in a narrow adapter with tests and a defined unknown-error fallback.
- **Verification** Search for message-based branching.

## Modules and Imports

#### NODE-MOD-001 — Runtime format and resolution are explicit

- **Modality** Mandatory
- **Applicability** Packages with native resolution, emitted Node source or mixed-format consumers.
- **Rule** Resolve the nearest package boundary and explicit extensions (`.mjs` and `.cjs` select the format regardless of package type). Native ESM relative imports name the runtime file including its extension. In emitted TypeScript, use the specifier corresponding to emitted JS, unless the project's toolchain deliberately rewrites it. Keep interop explicit through supported dynamic `import()`, `createRequire` or a compatible exported entry point.
- **Rationale** Mixed systems cause dual-package hazards (two instances of a module), `ERR_REQUIRE_ESM`, and resolution failures that only appear at runtime.
- **Failure** An ESM package importing `./config` without extension under Node's native resolver.
- **Valid** `import { load } from './config.js'` in ESM TypeScript compiled for Node.
- **Exceptions** Bundlers and loaders may implement different resolution. A dual-format package with deliberate export conditions is valid if each advertised entry loads and shared singleton state is either genuinely shared or explicitly independent.
- **Verification** Build and run the supported entry points under the deployed Node version, from a consumer of the public exports. Check Node-aware TypeScript resolution and compare `import` and `require` conditions where advertised.

#### NODE-MOD-002 — Explicit built-in imports

- **Modality** Recommended
- **Applicability** Imports of Node built-in modules.
- **Rule** Import built-ins with the `node:` prefix (`node:fs/promises`, `node:crypto`).
- **Rationale** The prefix cannot be shadowed by a package of the same name and signals a built-in.
- **Failure** `import fs from 'fs'` in new code.
- **Valid** `import { readFile } from 'node:fs/promises'`.
- **Exceptions** Runtimes or tooling that do not support the prefix.
- **Verification** Lint rule or search.

#### NODE-MOD-003 — Side-effect imports are explicit and ordered

- **Modality** Mandatory
- **Applicability** Startup hooks, polyfills, instrumentation and stateful module initialization.
- **Rule** Make required initialization precede imports that observe it throughout the runtime graph. Use a configured preload or a bootstrap that finishes setup before dynamically importing the dependent entry. Keep library acquisition outside module evaluation except for intentional, documented registration.
- **Rationale** ESM static imports evaluate before the importing module's body. Instrumentation installed in that body can miss a dependency loaded via a static import.
- **Failure** `configure(); import './server.js'` where server reads the configuration at module evaluation, or a library that opens a database connection when imported.
- **Valid** In bootstrap, `await configure(); await import('./server.js');`. Use the runtime's preload hook for tooling that must initialize even earlier.
- **Exceptions** Intentional deterministic registration or an established instrumentation preload. Document its order and check it in the real graph.
- **Verification** Inspect runtime import order, then check that instrumentation or configuration is in effect on a cold start.

#### NODE-MOD-004 — No accidental runtime cycles

- **Modality** Mandatory
- **Applicability** New static or dynamic dependencies visible to the runtime.
- **Rule** Preserve an acyclic runtime dependency graph for new code by default. Fix newly introduced cycles that observe partly initialized state or violate the repository's dependency constraints. Type-only edges erased by the compiler do not create a runtime cycle.
- **Rationale** Cycles yield `undefined` bindings under CommonJS and temporal-dead-zone errors under ESM depending on load order.
- **Failure** `a.ts` imports `b.ts`, which imports `a.ts` for a constant.
- **Valid** Move the shared declaration to a third module both import.
- **Exceptions** Existing or documented intentionally safe cycles require evidence across supported entry orders. Compiler-valid type-only edges are governed separately by repository architectural constraints.
- **Verification** `madge --circular` or ESLint `import/no-cycle` where available; inspect new imports.

### Native TypeScript and compiled entry points

A compiled native ESM package may use `import { load } from './config.js'` in TypeScript because Node runs the emitted JavaScript. A package using Node's native TypeScript loader typically imports the real `./config.ts` file where supported. Type stripping does not apply compiler path aliases, rewrite the import graph for deployment, or validate types. Choose settings for the real build and runtime. Check package exports and consumer entry points on the minimum supported Node version. A production start command may use a different resolver than the test runner.

## Naming and Style

#### NODE-STYLE-001 — Names

- **Modality** Recommended
- **Applicability** Identifiers in modified handwritten code.
- **Rule** `camelCase` for variables, functions, and operations; `PascalCase` for types, interfaces, classes, and enums. Reserve `UPPER_SNAKE_CASE` for semantic constants where the repository follows that convention. Booleans read as predicates (`isPaid`, `hasItems`). Names describe domain meaning, not type (`orderIds`, not `arr`).
- **Rationale** Predictable identifier names help readers distinguish values and types. Directory and file naming follow the project's placement rules.
- **Failure** `const Data = []`; `function process_order()`.
- **Valid** `const pendingOrders: Order[] = []`.
- **Exceptions** Wire-format field names mapped at the boundary.
- **Verification** Lint naming rules where configured; inspect the diff.

#### NODE-STYLE-002 — Strict equality and explicit nullish handling

- **Modality** Mandatory
- **Applicability** Value comparisons, fallback expressions and optional chaining.
- **Rule** Use `===`/`!==`. Use `??` for defaults when `0`, `''`, or `false` are valid values; use `?.` only where absence is legitimate, not to hide a value that must exist.
- **Rationale** `==` coerces types; `||` replaces valid falsy values; blanket `?.` converts a defect into `undefined` downstream.
- **Failure** `const limit = query.limit || 50` when `0` is meaningful; `order?.total` where an order must exist.
- **Valid** `const limit = query.limit ?? 50`; fail fast when the order is missing.
- **Exceptions** `== null` to test both `null` and `undefined` where the style guide allows it.
- **Verification** ESLint `eqeqeq`; inspect defaults.

#### NODE-STYLE-003 — Avoid shared mutable module state

- **Modality** Recommended
- **Applicability** Mutable module variables, shared clients and request state.
- **Rule** Prefer `const`, pure functions, and explicit dependencies over module-level mutable variables. Do not mutate function arguments unless the contract says so.
- **Rationale** Module state is shared across all requests in a process and leaks between tests.
- **Failure** `let currentUser` at module level set by middleware. Even on one JavaScript thread, requests interleave at await points.
- **Valid** Request-scoped context passed explicitly or via `AsyncLocalStorage`.
- **Exceptions** Caches and clients created once at startup and treated as immutable references.
- **Verification** Inspect top-level `let` and mutations of parameters.

#### NODE-STYLE-004 — Formatting by tool

- **Modality** Recommended
- **Applicability** Formatting in modified handwritten files.
- **Rule** Formatting follows the repository formatter (Prettier, Biome, or ESLint stylistic rules); do not hand-format against it.
- **Rationale** Tool-owned formatting keeps diffs focused.
- **Failure** Large whitespace-only diffs in a behavior change.
- **Valid** Formatter applied to changed files only.
- **Exceptions** None.
- **Verification** Formatter check mode (`prettier --check`, `biome check`).

## Runtime, Event Loop, and Resources

#### NODE-RT-001 — Never block the event loop on request paths

- **Modality** Mandatory
- **Applicability** Request, queue-consumer and latency-sensitive paths.
- **Rule** Request and message-handling paths do not use synchronous I/O (`fs.readFileSync`, `execSync`, `crypto.pbkdf2Sync` with high iteration counts) or unbounded CPU work (large `JSON.parse`/`JSON.stringify`, regex with catastrophic backtracking, big sorts). Use async APIs for I/O. CPU-heavy JavaScript still runs on the calling thread even inside an async function. Bound work, use a worker or move it to a separate service. Bound concurrent use of the shared worker pool as well.
- **Rationale** Node.js runs JavaScript on one thread; a blocked loop stalls every concurrent request and timer.
- **Failure** `fs.readFileSync` of a template inside a handler; `pbkdf2Sync` per login.
- **Valid** Load templates at startup. Use `await promisify(pbkdf2)(...)` or a worker for expensive derivation, with request and concurrency bounds.
- **Exceptions** Startup code and CLI scripts.
- **Verification** Search request paths for `*Sync` calls; event-loop delay metrics (`perf_hooks.monitorEventLoopDelay`) under load.

#### NODE-RT-002 — Streams respect backpressure and are destroyed on error

- **Modality** Mandatory
- **Applicability** Streaming producers, consumers and managed resources.
- **Rule** Use `pipeline` for streams owned by the operation, or a documented adapter with equivalent cleanup and backpressure. When `write()` returns false, stop producing until drain. Also observe error, closure and cancellation while waiting. The write was already accepted for buffering. Resending the same chunk duplicates output.
- **Rationale** `.pipe()` without error handling leaks file descriptors and sockets; ignoring backpressure buffers unbounded data in memory.
- **Failure** `readable.pipe(res)` with no error handling; writing a large export row by row ignoring `write()`'s return value.
- **Valid** `await pipeline(source, transform, destination)`.
- **Exceptions** A direct HTTP pipeline can destroy the request or response socket before a fallback is sent. Complete checks that must return a response before a pipeline takes ownership, and define stream failure behavior once streaming starts. Keep externally owned resources outside a destructive pipeline where necessary.
- **Verification** Inspect stream code; test with a failing source and a slow consumer.

#### NODE-RT-003 — Graceful shutdown on signals

- **Modality** Mandatory
- **Applicability** Long-running services and workers with work to drain or release.
- **Rule** Long-running servers and workers handle `SIGTERM` (and `SIGINT` where relevant): stop accepting new work (`server.close()`, stop consumers), finish or abort in-flight work within a deadline, close pools and clients, then exit. Define the hard-stop behavior on deadline and, if supported, a second signal. Keep shutdown idempotent and aligned with the supervisor's budget.
- **Rationale** Orchestrators send `SIGTERM` before `SIGKILL`; without handling, in-flight requests fail and messages are redelivered or lost.
- **Failure** No signal handler; `process.exit()` immediately on `SIGTERM` with requests in flight.
- **Valid** Stop HTTP intake and queue polling, then await active work before closing its database pool. Track upgraded sockets separately. `server.close()` does not close them. Idle HTTP connection behavior differs across supported Node versions. Record failed shutdown with a suitable exit code.
- **Exceptions** Short-lived CLI processes.
- **Verification** Inspect entry point; test by sending `SIGTERM` during a slow request.

#### NODE-RT-004 — Timers and handles are owned and cleared

- **Modality** Recommended
- **Applicability** Scheduled callbacks, lifecycle-owned timers and handles.
- **Rule** Clear intervals and timeouts when their owner stops; use `unref()` only for timers that must not keep the process alive and whose loss is acceptable; prefer `timers/promises` with an `AbortSignal`.
- **Rationale** Leaked handles keep processes and test runners alive and repeat work after shutdown.
- **Failure** `setInterval(refreshCache, 60000)` created in a module with no stop path.
- **Valid** Interval started in `start()`, cleared in `stop()`.
- **Exceptions** None.
- **Verification** Test runner open-handle detection; inspect `setInterval` usage.

#### NODE-RT-005 — Bounded in-memory accumulation

- **Modality** Mandatory
- **Applicability** Data structures whose capacity depends on input or workload.
- **Rule** Do not accumulate unbounded request bodies, query results, or queues in memory; enforce size limits on bodies and paginate or stream large results.
- **Rationale** A single large input can exhaust the heap and crash the process for all users.
- **Failure** `express.json()` without a `limit` on a public endpoint; loading an entire table into an array to export it.
- **Valid** Body size limit; streaming cursor export.
- **Exceptions** Data bounded by construction; state the bound.
- **Verification** Inspect parsers, queries, and in-memory collections on request paths.

## Testing Node.js Code

#### NODE-TEST-001 — Await everything a test starts

- **Modality** Mandatory
- **Applicability** Async tests and assertion promises.
- **Rule** Async tests return or await every promise and assert rejections with the runner's async assertions (`await assert.rejects(...)`, `await expect(p).rejects...`).
- **Rationale** An un-awaited assertion passes vacuously or fails in a later test.
- **Failure** `expect(service.run()).rejects.toThrow()` without `await`.
- **Valid** `await expect(service.run()).rejects.toThrow(NotFoundError)`.
- **Exceptions** None.
- **Verification** Lint `no-floating-promises` on test files; inspect async tests.

#### NODE-TEST-002 — Deterministic time and randomness

- **Modality** Mandatory
- **Applicability** Tests of time-dependent or randomized behavior.
- **Rule** Tests that depend on time, timers, or randomness control them (fake timers, injected clocks, seeded generators) instead of sleeping or relying on wall-clock time.
- **Rationale** Real sleeps make tests slow and flaky.
- **Failure** `await new Promise(r => setTimeout(r, 500))` to wait for a retry.
- **Valid** `mock.timers.enable()` (node:test) or `vi.useFakeTimers()` and advance time.
- **Exceptions** Integration tests that verify real timeouts with generous margins.
- **Verification** Search tests for real sleeps and `Date.now()` without injection.

#### NODE-TEST-003 — Test through public operations with substitutable dependencies

- **Modality** Recommended
- **Applicability** Unit-of-behavior tests with substitutable dependencies.
- **Rule** Construct the unit through its public factory with fake implementations of its declared dependencies; avoid patching module internals or exporting private helpers for tests.
- **Rationale** Tests coupled to internals break on refactoring and miss wiring defects.
- **Failure** Module mocking that replaces a private import of the unit under test.
- **Valid** `createCancelOrder({ store: fakeStore, refunds: fakeRefunds })`.
- **Exceptions** Third-party modules without injection points.
- **Verification** Inspect mocks and test imports.

#### NODE-TEST-004 — Clean up resources

- **Modality** Mandatory
- **Applicability** Tests opening resources or modifying process-wide state.
- **Rule** Tests close servers, pools, and handles they open (`after`/`afterEach`), and leave no global state modified.
- **Rationale** Leaked handles hang the runner or leak state between tests.
- **Failure** A test starts an HTTP server and never closes it.
- **Valid** `after(() => new Promise((resolve, reject) => server.close(err => err ? reject(err) : resolve())))` after successful startup. Close test-owned upgraded sockets when applicable.
- **Exceptions** None.
- **Verification** Runner open-handle detection (`--detectOpenHandles` in Jest) and test isolation runs.

#### NODE-TEST-005 — Classify verification commands by actual side effects

- **Modality** Mandatory
- **Rule** Use already available project tools, inspect wrappers and run uncertain commands against a disposable copy. Report each executed check and its actual result.
- **Applicability** Verification after Node.js or TypeScript edits and read-only analysis.
- **Rationale** `tsc --noEmit` suppresses JS/declaration emit but incremental build metadata may still be written. Lint caches, snapshot updates, coverage and task wrappers can also write. A Node syntax check or native TypeScript execution does not type-check the project.
- **Failure** Running `npx tsc` to silently install a missing compiler, or claiming a clean type check from `node --check`.
- **Valid** Run the installed project checker and lint without fix flags. Inspect incremental settings and direct any necessary output to an isolated copy. Run existing tests under the deployed module and rejection settings.
- **Exceptions** A separate authorized setup or edit task may update artifacts. A missing tool is an unavailable check, not a success.
- **Verification** Compare the target before and after read-only checks, examine checked projects and runner flags, and distinguish failure, execution error and skipped/unavailable checks.
