# Go Code Convention (fixed skill)

Applies to: new and changed Go code in this run — how the code is written. Skip it when the change has no such code. The repository's own rules come first where they keep correctness, safety and compatibility; record any departure from this skill with its reason. In a review, cite the section a finding rests on; a broken mandatory rule is `blocking`. For the practice it covers, this fixed skill replaces any installed skill of the same kind.

Source: Go Code Convention, foundation version 1.1.

## Purpose

Define idiomatic Go conventions for implementation, API design, types, collections, errors and logging, concurrency and resources, data contracts, testing, performance, and verification, so new and modified Go code is correct, clear, and consistent.

## Scope

New and modified handwritten Go code and verification of affected Go behavior. Use this foundation by itself for language mechanics. Resolve the project's toolchain, effective language version, formatter, build contexts, API constraints and existing tests before applying Go conventions.

## Non-goals

This foundation owns Go identifiers, import formatting, API idioms, runtime behavior and tests. Package and file placement, dependency direction, generic engineering standards and review authorization remain separate concerns.

## Core principles

- Apply these conventions to new and modified handwritten Go code. Follow explicit repository conventions where they preserve correctness, safety, and lifecycle guarantees. Use features supported by the project's minimum Go version.
- Preserve existing behavior, compatibility, and public contracts unless the task requires a change. Keep convention-only fixes scoped to the affected code.
- Prioritize correctness, clarity, simplicity, maintainability, concision, and consistency in that order. Prefer concrete types, explicit behavior, direct implementations, composition, and reuse. Make important decisions, transformations, and side effects visible. Introduce complexity only for current requirements.
- Rule records state the modality of their main rule. Under detailed guidance, explicit safety, correctness and compatibility constraints remain mandatory. Idioms phrased as `prefer` or `avoid` are defaults. An advisory threshold may require inspection without prescribing a rewrite.

## Mandatory rules

Apply the mandatory criteria to actual Go behavior, including error identity, lifecycle and compatibility.

- Errors are handled or returned with context, never silently discarded; panics are not used for expected failures (errors and logging).
- Every goroutine has an owner and a termination path; contexts are propagated, never replaced to bypass cancellation; resources are released on every path (concurrency and resources).
- Serialized and protobuf contracts keep field numbers, names, and presence semantics compatible (data contracts).
- Code is formatted and import-organized with the repository's tools, and verification claims reflect executed checks only (review and verification).

## Recommended practices

Statements phrased with `prefer` or `usually`, and numeric thresholds such as parameter counts, are defaults: follow them unless a stated reason justifies an exception (functions and APIs, code style, types and initialization, collections and values, testing and performance).

## Sections

The sections below are included in full; apply only those relevant to the code and task.

- Code style covers formatting, naming, imports, control flow, scope, and documentation.
- Functions and APIs covers signatures, parameter counts, optional configuration, abstractions, dependencies, and compatibility.
- Types and initialization covers value semantics, pointers, receivers, structs, embedding, interfaces, generics, and package state.
- Collections and values covers slices, maps, iteration, enums, text, formatting strings, and time.
- Errors and logging covers error creation, wrapping, propagation, panics, exit handling, and logs.
- Concurrency and resources covers context, goroutines, channels, synchronization, timers, and cleanup.
- Data contracts covers serialization and protobuf.
- Testing and performance covers writing tests, profiling, benchmarking, and fuzzing.
- Review and verification applies when reviewing Go code or verifying Go changes after editing.

## Applicability and exceptions

Apply to new and modified handwritten Go code. Explicit repository conventions take precedence where they preserve correctness, safety, and lifecycle guarantees. Numeric thresholds trigger the inspection specified by the rule. Describe the reason for justified exceptions. Generated code is exempt from handwritten style rules. Verify compatibility and change its source of truth when needed. Cite the stable Go ID in new results. Historical `GO-CONV:<reference-file>#<section>` citations still resolve to the retained section headings.

## Verification

Use the version-aware command boundary in review and verification. Check formatting and imports, run scoped tests and diagnostics, and exercise dependent packages, affected build targets and race detection where applicable.

## Errors and logging

### Error construction

#### GO-ERR-NEW-001 — Error construction

- **Modality** Recommended
- **Rule** Return descriptive, classifiable errors with safe context.
- **Applicability** Apply when changed Go behavior or its caller contract involves error construction.
- **Rationale** Generic or sensitive messages prevent diagnosis or leak data.
- **Failure** `errors.New("failed")` with no distinct operation or class.
- **Valid** Use a sentinel or typed error when callers branch and include context without credentials.
- **Exceptions** Externally defined message text may be required.
- **Verification** Inspect call sites and public responses and check redaction.

**Detailed guidance**

- Return errors for recoverable failures.
- Use `errors.New` for static errors.
- Use `fmt.Errorf` when an error requires formatted context.
- Use sentinel errors when callers need stable error classification.
- Use custom error types when callers need structured error details.
- Do not introduce custom error types when ordinary errors satisfy the contract.
- Use lowercase error messages without trailing punctuation by default.
- Preserve proper nouns, acronyms, and externally mandated text when necessary.
- Include meaningful operation context.
- Avoid vague error messages such as `something went wrong`.
- Avoid repetitive error prefixes that add no new information.
- Do not expose credentials, tokens, secrets, or sensitive request data in errors.

### Error handling and propagation

#### GO-ERR-PROP-001 — Error handling and propagation

- **Modality** Mandatory
- **Rule** Observe meaningful failures and preserve the error identity and cleanup behavior callers rely on.
- **Applicability** Apply when changed Go behavior or its caller contract involves error handling and propagation.
- **Rationale** Using an errored value or changing identity can turn storage failure into wrong behavior.
- **Failure** Formatting a sentinel with `%v` when callers need `errors.Is`, or discarding a failed commit.
- **Valid** Return a wrapped or deliberately translated error and assert its identity through the public operation.
- **Exceptions** Wrapping exposes identity as part of the API. Translate it deliberately if implementation identity should remain private.
- **Verification** Test dependency failure, expected error classification, and cancellation or deadline semantics.

**Detailed guidance**

- Handle every meaningful returned error.
- Check an error before using results that depend on successful execution.
- Return early when execution cannot continue safely.
- Do not silently discard errors.
- Ignore an error only when its irrelevance is established and intentional.
- Use `errors.Is` to match sentinel errors and wrapped error identities.
- Use `errors.As` to inspect error types through wrapping.
- Do not classify errors using string matching when a structured mechanism exists.
- Wrap errors with `%w` when callers should retain access to the underlying error.
- Use `%v` or explicit translation when exposing the underlying error would violate an abstraction boundary.
- Do not wrap errors mechanically at every function boundary.
- Add context only when it improves diagnosis or classification.
- Translate infrastructure errors into domain errors where required by the application contract.
- Preserve cancellation and deadline semantics when translating errors.
- Do not replace specific failures with generic errors unnecessarily.
- Handle an error once at the appropriate responsibility boundary.
- Avoid logging and returning the same error when downstream callers will log it again.
- Log recovered or deliberately suppressed failures when operationally relevant.
- Do not suppress primary failures with cleanup errors.
- Preserve multiple independently relevant failures when appropriate.
- Use `errors.Join` when supported and when multiple errors need to remain observable.

### Panic and process termination

#### GO-ERR-EXIT-001 — Panic and process termination

- **Modality** Mandatory
- **Rule** Return recoverable failures. Keep process termination at the entry point after cleanup.
- **Applicability** Apply when changed Go behavior or its caller contract involves panic and process termination.
- **Rationale** `os.Exit` skips defers. Panics in unrelated goroutines are outside another goroutine's recovery scope.
- **Failure** Calling `log.Fatal` from a reusable library during a normal failure.
- **Valid** Have `run` own cleanup and return an error. The entry point chooses the exit code after `run` returns.
- **Exceptions** An explicit Must API or invariant panic must have a clear supported contract.
- **Verification** Exercise failure paths with a subprocess where exit behavior matters.

**Detailed guidance**

- Do not use `panic` for ordinary validation, business failures, or dependency failures.
- Reserve panic for unrecoverable invariant violations or APIs explicitly designed to panic.
- Do not introduce `Must` helpers for ordinary runtime operations.
- Use `Must` helpers only when failure represents invalid initialization or programmer configuration.
- Do not use panic and recover as ordinary control flow.
- Recover panics only at deliberate isolation boundaries where recovery is safe.
- Preserve diagnostic information when recovering a panic.
- Do not silently recover and continue with potentially invalid state.
- Do not call `os.Exit`, `log.Fatal`, or equivalent termination functions from reusable packages.
- Keep process termination at the executable entry point.
- Return startup and runtime errors to the entry point.
- Ensure required cleanup completes before calling `os.Exit`.
- Centralize exit-code decisions instead of terminating from multiple internal layers.

### Logging conventions

#### GO-ERR-LOG-001 — Logging conventions

- **Modality** Recommended
- **Rule** Use useful, stable structured context at the owning boundary.
- **Applicability** Apply when changed Go behavior or its caller contract involves logging conventions.
- **Rationale** Duplicate logs obscure incidents and sensitive values outlive the request.
- **Failure** Each layer logs and rethrows the same failure with credentials in fields.
- **Valid** Wrap at the relevant boundary and log once where the outcome is owned, with safe fields.
- **Exceptions** A deliberately recovered local failure may need its own operational event.
- **Verification** Capture representative logs and verify field stability and redaction.

**Detailed guidance**

- Use the repository's established logger.
- Prefer structured logging for production application events.
- Keep log messages concise and meaningful.
- Use stable field names.
- Include operation context needed to understand a failure.
- Use log levels according to operational significance.
- Do not log normal expected outcomes as errors.
- Do not log every layer of the same propagated failure.
- Do not log secrets, credentials, access tokens, or unnecessary personal data.
- Do not use logs as a substitute for returning actionable errors.
- Do not introduce a second logging framework without a concrete requirement.

## Concurrency and resources

### Context

#### GO-CONC-CTX-001 — Context

- **Modality** Mandatory
- **Rule** Propagate contexts and release each derived cancellation function within its intended scope.
- **Applicability** Apply when changed Go behavior or its caller contract involves context.
- **Rationale** Cancellation is cooperative. Replacing the parent or delaying its cancel function extends request work.
- **Failure** Using `context.Background()` in request SQL or deferring cancels inside an unbounded loop.
- **Valid** Use request context, derive a deadline if needed and cancel inside each iteration's own scope.
- **Exceptions** A truly detached job needs separate ownership, a bound and an explicit contract.
- **Verification** Cancel a parent while a child blocks and verify error identity and termination.

**Detailed guidance**

- Accept `context.Context` as the first parameter when an operation requires it.
- Name the parameter `ctx`.
- Do not pass a nil context.
- Propagate the caller's context through downstream operations.
- Do not replace a caller context with `context.Background()` or `context.TODO()` to bypass cancellation.
- Use a root context only at a legitimate lifecycle boundary.
- Derive child contexts when operations need shorter deadlines or additional cancellation.
- Always release resources associated with derived cancelable contexts.
- Call cancellation functions when the associated operation completes.
- Do not accumulate deferred cancellations inside long-running loops.
- Do not store request contexts in long-lived structs.
- Do not use context values as ordinary optional parameters.
- Use context values only for request-scoped data that crosses appropriate boundaries.
- Use private, typed context keys.
- Avoid collisions caused by plain string context keys.
- Do not detach work from cancellation without an explicit lifecycle owner.
- Bound deliberately detached operations with their own timeout or cancellation mechanism.
- Ensure blocking operations can observe cancellation when the contract requires it.
- Preserve context cancellation and deadline errors where relevant.

### Goroutines

#### GO-CONC-LIFE-001 — Goroutines

- **Modality** Mandatory
- **Rule** Every goroutine has an owner, a reachable termination path and coordinated completion where needed.
- **Applicability** Apply when changed Go behavior or its caller contract involves goroutines.
- **Rationale** Canceling a context cannot interrupt operations that never observe it.
- **Failure** An abandoned producer blocks on send after the consumer returns.
- **Valid** Select on cancellation at the send, propagate failures and join owned workers before releasing their resources.
- **Exceptions** Process-owned workers may live as long as the application if shutdown is intentional and verified.
- **Verification** Use controlled barriers and time-bounded joins, plus race detection.

**Detailed guidance**

- Start goroutines only when concurrency provides a concrete benefit.
- Every goroutine must have a defined owner and termination condition.
- Do not create unbounded fire-and-forget goroutines.
- Provide cancellation or shutdown mechanisms for long-lived goroutines.
- Provide a way to wait for owned goroutines to finish.
- Do not start goroutines during package initialization.
- Do not assume that canceling a context automatically stops a goroutine.
- Ensure goroutines observe cancellation while waiting, receiving, sending, or performing blocking operations.
- Propagate asynchronous errors to the owner when they affect the result.
- Bound concurrent work when input volume is unbounded.
- Avoid launching one goroutine per item without considering workload size.
- Use `sync.WaitGroup` for coordinated completion.
- Use an established error group implementation when coordinated error propagation and cancellation are required.
- With Add/Done, register work before starting it when the counter is zero and Wait can run. Use Done exactly once per accepted task. With Go 1.25+ `WaitGroup.Go`, use its API contract, including the requirement that the function must not panic. A completion group alone does not propagate cancellation or errors.
- Do not copy synchronization objects after use.
- Avoid background work whose lifetime exceeds the resources it accesses.

### Channels

#### GO-CONC-CHAN-001 — Channels

- **Modality** Mandatory
- **Rule** Define the send/receive and closure protocol, including bounded buffers.
- **Applicability** Apply when changed Go behavior or its caller contract involves channels.
- **Rationale** A send after close panics, and a nil channel blocks outside an appropriate select.
- **Failure** Any of several workers closes the shared results channel.
- **Valid** One coordinator closes after all senders finish. Cancel both send and receive where needed.
- **Exceptions** A nil channel intentionally disables a select case. Keeping a channel open is valid if nobody waits for closure.
- **Verification** Exercise cancellation, closed receives and a full buffer.

**Detailed guidance**

- Use channels for communication, coordination, and ownership transfer.
- Use mutexes when protecting shared state is simpler than channel-based coordination.
- Default to unbuffered channels or channels with capacity one.
- Use larger buffers only when justified by throughput, batching, or explicit queue requirements.
- Define what happens when a buffered channel becomes full.
- Do not use arbitrary large buffers to hide backpressure.
- Make the channel owner responsible for determining when no further sends can occur.
- Close a channel only after all senders have finished.
- Do not close channels from arbitrary receivers.
- Do not send to closed channels.
- Do not close channels multiple times.
- Use receive-only and send-only channel types when they clarify API capabilities.
- Check the receive status when channel closure is meaningful.
- Avoid blocking forever on nil channels.
- Use cancellation-aware `select` statements for operations that may otherwise block indefinitely.
- Do not use `select` with `default` to create accidental busy loops.
- Do not silently drop messages unless dropping is an explicit contract.

### Synchronization

#### GO-CONC-SYNC-001 — Synchronization

- **Modality** Mandatory
- **Rule** Use one consistent synchronization strategy for each shared mutable invariant.
- **Applicability** Apply when changed Go behavior or its caller contract involves synchronization.
- **Rationale** Partial locking or mixed atomic and ordinary access provides no sound ownership guarantee.
- **Failure** Store with a lock but read the same map outside it.
- **Valid** Use the same lock or ownership transfer for reads and writes. Avoid copying the lock.
- **Exceptions** Immutable data can be shared after safe publication.
- **Verification** Trace all access paths and run `go test -race` on representative concurrency.

**Detailed guidance**

- Protect every shared mutable value accessed concurrently.
- Prefer simple synchronization mechanisms.
- Use the zero value of `sync.Mutex` and `sync.RWMutex` when appropriate.
- Store mutexes as private fields.
- Do not expose locks as part of a public API.
- Keep all accesses to protected state under the same synchronization strategy.
- Keep critical sections focused.
- Avoid holding locks during external network calls or unrelated blocking operations.
- Use `defer` to release locks when the function scope matches the critical section.
- Avoid retaining locks longer than required.
- Do not recursively acquire non-reentrant locks.
- Define a consistent lock acquisition order when multiple locks are necessary.
- Do not use `RWMutex` automatically; use it when the access pattern justifies it.
- Use atomic operations for simple atomic state transitions.
- Prefer standard-library typed atomics when supported by the project's Go version.
- Do not mix atomic and non-atomic accesses to the same concurrently accessed value.
- Do not use atomics to implement complex multi-field invariants without a justified synchronization design.
- Use `sync.Once` for genuine one-time execution.
- Account for failure and retry semantics before using one-time initialization.

### Timers and tickers

#### GO-CONC-TIMER-001 — Timers and tickers

- **Modality** Mandatory
- **Rule** Own timer lifecycle and follow the effective timer semantics for the module and runtime.
- **Applicability** Apply when changed Go behavior or its caller contract involves timers and tickers.
- **Rationale** Old asynchronous timer channels can yield stale values after Stop or Reset when reused incorrectly.
- **Failure** Deploying a modern timer reset pattern to a module using pre-1.23 timer channels.
- **Valid** Use the documented version-specific stop/drain/reset protocol or replace the timer under a single owner.
- **Exceptions** One-shot timeouts can avoid reuse when allocation is immaterial.
- **Verification** Check the main module and `GODEBUG`. Test cancellation and reset under supported semantics.

**Detailed guidance**

- Use timers and tickers for time-based coordination rather than uncontrolled sleep loops.
- Stop owned tickers when their lifecycle ends.
- Stop timers when required to cancel pending work.
- Check the main module's `go` version and any timer-semantics override supported by the deployed toolchain. Go 1.23 introduced synchronous timer channels with the guarantee that after Stop or Reset returns a later receive cannot observe a stale pre-call value. Older asynchronous channels require single-owner stop/drain/reset coordination. Drain only when the old contract and the owner's state establish that a value remains pending, or replace the timer to avoid ambiguous ownership. This guarantee concerns channel-based timers, not completion of an `AfterFunc` callback.
- Avoid repeatedly creating timers inside hot loops when a reusable timer is appropriate.
- Make long-running periodic workers cancellation-aware.
- Do not use fixed sleeps as a substitute for synchronization.
- Do not assume timer execution occurs at an exact wall-clock instant.

### Resource management

#### GO-CONC-CLEAN-001 — Resource management

- **Modality** Mandatory
- **Rule** Release each owned resource on normal and failure paths and preserve significant cleanup errors.
- **Applicability** Apply when changed Go behavior or its caller contract involves resource management.
- **Rationale** Leaked bodies and rows consume pools. Ignored close failures can hide incomplete writes.
- **Failure** Deferring Close before checking acquisition or returning a partial result after iteration error.
- **Valid** Register cleanup after acquisition and check the terminal result before reporting success.
- **Exceptions** A documented ownership transfer makes cleanup the recipient's responsibility.
- **Verification** Test acquisition failure, midstream errors and partial startup cleanup.

**Detailed guidance**

- Define ownership for every acquired resource.
- Close resources acquired by the current operation unless ownership is explicitly transferred.
- Schedule cleanup immediately after successful acquisition.
- Prefer `defer` when cleanup belongs to the current function scope.
- Do not defer cleanup before confirming successful acquisition.
- Avoid accumulating deferred cleanup operations inside large or unbounded loops.
- Use scoped helpers when resources must be released after each iteration.
- Account for cleanup errors that can affect correctness or data integrity.
- Close files, response bodies, database rows, connections, and other owned resources according to their contracts.
- Reuse long-lived clients and connection pools when designed for reuse.
- Do not close shared dependencies that the current operation does not own.
- Release resources during partial initialization failures.
- Shut down resources in an order compatible with their dependencies.
- Do not access resources after their ownership has ended.

#### GO-CONC-IO-001 — Complete HTTP and SQL consumption

- **Modality** Mandatory
- **Rule** Check the HTTP status expected by the contract, close owned bodies, and check terminal SQL iteration and commit errors.
- **Applicability** Go `net/http` clients and `database/sql` call paths, including failure paths and partial reads.
- **Rationale** `Client.Do` can succeed with a non-2xx response. A successful request can still fail during body reading. `rows.Next()` returns false at both exhaustion and failure.
- **Failure** Decode an HTTP error page as a success payload, or return collected rows without checking `rows.Err()`.
- **Valid** After successful `Do`, schedule `Body.Close`, check the expected status, then read under the proper bounds. After `QueryContext`, defer `rows.Close`, check each scan and `rows.Err()`, and report transaction success only after successful Commit.
- **Exceptions** A streaming API can transfer body ownership under an explicit contract. Some callers accept non-2xx statuses as typed outcomes. Avoid unbounded reads just to permit HTTP connection reuse.
- **Verification** Use a local HTTP test server for error status and truncated bodies. Exercise SQL scan/iteration and commit failure with the project's test adapter or disposable database.

## Data contracts

### Serialization and data contracts

#### GO-DATA-JSON-001 — Serialization and data contracts

- **Modality** Mandatory
- **Rule** Preserve JSON shape, presence and validation at external boundaries.
- **Applicability** Apply when changed Go behavior or its caller contract involves serialization and data contracts.
- **Rationale** Go's zero values and omission rules can collapse distinct wire states.
- **Failure** Adding `omitempty` to a required false boolean or using `[]T(nil)` where consumers require `[]`.
- **Valid** Use explicit tags, complete validation and a presence-aware representation where the contract distinguishes states.
- **Exceptions** Internal serialization with no external readers may evolve under the owning data policy.
- **Verification** Golden-test missing, null, explicit zero and empty values using the repository's codec.

**Detailed guidance**

- Use explicit field tags for structs serialized through external contracts.
- Preserve established field names and representation.
- Use `omitempty` only when omission is part of the intended contract. With standard `encoding/json`, a nil slice normally marshals to null and a non-nil empty slice to an empty array (byte slices are a special case). A plain `*T` on a fresh struct can distinguish a present non-null zero, but both absent and explicit null produce nil. If all three states are material, use a deliberately tested presence-aware decoder or inspect a raw field map before decoding.
- Distinguish absent fields, null values, zero values, and empty collections when required.
- Do not change public field types without considering compatibility.
- Do not expose internal persistence fields unintentionally.
- Separate transport representations from internal representations when their contracts differ.
- Convert and validate incoming data at the appropriate boundary.
- Do not silently discard invalid external values.
- Use typed structures instead of arbitrary maps when the data shape is known.
- Avoid unnecessary serialization and deserialization between internal operations.
- Do not serialize synchronization objects or runtime dependencies.

### Protobuf conventions

#### GO-DATA-PROTO-001 — Protobuf conventions

- **Modality** Mandatory
- **Rule** Respect generated API, protobuf field presence and stable wire identities.
- **Applicability** Apply when changed Go behavior or its caller contract involves protobuf conventions.
- **Rationale** A getter defaults unset fields. The returned zero alone cannot prove presence.
- **Failure** Using a getter as a presence test for optional false, or recycling a deleted field number.
- **Valid** Use generated presence accessors or reflection as applicable. Reserve removed numbers/names and compare with protobuf-aware tools.
- **Exceptions** Implicit-presence scalar fields intentionally cannot distinguish explicitly set default from unset.
- **Verification** Check the schema diff and round-trip old and new messages, including unknown enum values.

**Detailed guidance**

- Do not copy protobuf message values.
- Use generated getters when nil-safe access or generated API compatibility is needed.
- Respect field presence semantics.
- Do not assume that a zero value means a field was absent.
- Preserve field numbers and established enum values.
- Do not manually modify generated code.
- Do not expose transport-specific protobuf types throughout unrelated application logic without a reason.
- Use protobuf-aware cloning and comparison when message semantics require them.
- Do not assume ordinary reflection-based equality fully represents protobuf semantics.

## Review and verification

### Review conventions

#### GO-VER-EVID-001 — Review conventions

- **Modality** Mandatory
- **Rule** Base Go convention findings and verification claims on the actual affected Go behavior.
- **Applicability** Go convention assessments and claims about changed handwritten Go code, including alternate tags and dependent packages.
- **Rationale** Passing a formatter or spotting a style variation does not establish a defect.
- **Failure** Calling a required long callback a violation without reading its interface.
- **Valid** Inspect the interface, callers, Go version and selected build inputs before classifying the result.
- **Exceptions** A documented convention exception can be valid when correctness is preserved.
- **Verification** Record concrete source evidence and what builds or checks actually ran.

**Detailed guidance**

- Check each affected Go build context. Build constraints, external test packages and the module's minimum language version can change which declarations an actual caller sees.
- Classify a style preference, an inspection threshold and a language or caller-contract failure according to their rule's modality. Inspect actual signatures before flagging parameter count and use callers to determine whether a standard-library idiom preserves semantics.
- Keep convention-only changes behavior-preserving. Compare error identity, receiver method sets, nil and empty values, formatting-sensitive contract data and resource ownership wherever the changed code can affect them.

### Verification

#### GO-VER-TOOLS-001 — Verification

- **Modality** Mandatory
- **Rule** Separate diagnostics and tests from source-changing commands and verify relevant Go targets.
- **Applicability** Diagnostic, test, formatter, fix and module commands used to inspect or verify changed Go code.
- **Rationale** Some tools rewrite files or module metadata, and plain tests do not cover other targets or unexercised races.
- **Failure** Running `go fix ./...` on a shared read-only target and calling it a successful static analysis check.
- **Valid** Use diagnostic and non-writing modes with repository toolchain support, or run necessary checks in an isolated copy.
- **Exceptions** Write modes require actual edit authorization. Absent tools or dependencies leave a check unverified.
- **Verification** Inspect exit statuses, output, target list and worktree effects against the checks below.

**Detailed guidance**

After writing or modifying Go code:

- Format every added or modified handwritten Go file.
- Apply the repository's configured import formatting.
- Run the relevant package tests.
- Run dependent package tests when public behavior or contracts change.
- Run ordinary `go vet` or the repository's diagnostic workflow. Inspect custom `-vettool` executables and task wrappers before calling them read-only.
- `go fmt`, formatters with write flags, `go fix`, `go vet -fix` (where supported) and `go mod tidy` can rewrite source or module files. Keep writes within the authorized scope and inspect the diff. Use `gofmt -l` / `gofmt -d` and the configured import check for read-only diagnostics. `gofmt -l` reports file names without necessarily returning an error just because they appear.
- Check the installed tool's help before using `go fix -diff` or a vet fix preview. Use `go vet -fix -diff` where supported. Go 1.27.4 rejects `go vet -diff` on its own. The combined flags request the patch without applying it. Treat an unexpected flag combination as unavailable and inspect it in a disposable copy before relying on it. The redesigned Go 1.26 fix workflow is not interchangeable with older releases. `go mod tidy -diff` is available since Go 1.23. A supported preview may exit nonzero for pending changes. Distinguish a shown diff from package-loading or command errors. If a preview is unavailable, preserve the target and use an isolated copy if a proposed rewrite must be inspected.
- In read-only work, also inspect module/workspace/toolchain flags, generators, test side effects and wrappers. Use the configured module mode (for example `-mod=readonly` or an existing vendor mode) where applicable. `-mod=readonly` does not guarantee zero worktree writes, zero downloads or protection from tests. Run uncertain checks in a disposable copy with required local module and workspace inputs preserved.
- Run configured linters.
- Run race detection for affected concurrent behavior when supported.
- Verify that error handling and resource cleanup remain correct.
- Verify that context cancellation and goroutine termination remain correct.
- Verify that public contracts and serialization semantics remain unchanged unless intentionally modified.
- Verify that no unnecessary dependencies, abstractions, interfaces, or global state were introduced.
- Do not suppress linter findings merely to make verification pass.
- Use narrow, documented suppressions only for justified exceptions.
- Report verification steps that could not be executed.
- Do not claim that checks passed unless they were actually executed successfully.

## Functions and APIs

### Functions and methods

#### GO-API-FUNC-001 — Functions and methods

- **Modality** Recommended
- **Rule** Keep one coherent function responsibility and make effects explicit.
- **Applicability** Apply when changed Go behavior or its caller contract involves functions and methods.
- **Rationale** Hidden mutation and ambiguous return values make otherwise valid calls unsafe.
- **Failure** A read-like function sorts the caller's slice in place without a documented mutation contract.
- **Valid** Copy before sorting or expose and document an explicit mutation operation.
- **Exceptions** Intentional in-place transformations are valid under a clear contract.
- **Verification** Trace writes to arguments and verify caller expectations.

**Detailed guidance**

- Give each function a coherent responsibility.
- Use methods when behavior belongs to a type.
- Use standalone functions when no receiver state or type relationship is required.
- Keep required inputs and outputs explicit.
- Avoid hidden side effects.
- Do not modify input arguments unexpectedly.
- Document intentional mutation.
- Return results in a consistent and predictable order.
- Place `error` last in return signatures.
- Place related return values together.
- Prefer named return values only when they clarify otherwise ambiguous results or support necessary deferred logic.
- Avoid naked returns in nontrivial functions.
- Avoid returning multiple unrelated values from a single function.
- Use result structs when returned values form a meaningful cohesive result.
- Do not create result structs merely to avoid ordinary multiple return values.
- Do not extract trivial functions solely to reduce function length.
- Avoid wrappers that only forward arguments without adding meaningful behavior.

### Function parameters

#### GO-API-PARAM-001 — Function parameters

- **Modality** Advisory
- **Rule** Prefer at most four counted parameters. More than six requires signature inspection, with a justified signature permitted.
- **Applicability** Apply when changed Go behavior or its caller contract involves function parameters.
- **Rationale** Length is evidence to examine, while ambiguous ordered inputs and hidden dependencies are the problems to solve.
- **Failure** `Run(ctx, notify, dryRun, filename, days, store, client, logger)` hides the meanings of flags and mixes data and dependencies.
- **Valid** Group the cohesive request fields and keep required constructor dependencies explicit. Keep a required callback signature intact after inspection.
- **Exceptions** Required interfaces, callbacks, frameworks, and public APIs. A long cohesive signature may be clearer than a wrapper.
- **Verification** Count by the rules below. Inspect the call sites and record why a long signature should remain or what responsibility should change.

**Detailed guidance**

- Prefer functions and methods with at most 4 parameters.
- Mandatory inspection begins at 7 counted parameters, with no automatic violation at 7 or above. At 5 or 6, apply judgment without treating the default of 4 as a cap.
- Exclude the receiver and `context.Context` from the parameter count.
- Count grouped parameters individually.
- Count a variadic parameter as one parameter.
- Review long signatures for unclear responsibilities, ambiguous arguments, or cohesive parameter groups.
- Introduce parameter structs when arguments describe one request, operation, or configuration concept.
- Do not group unrelated arguments merely to satisfy the parameter threshold.
- Keep required constructor dependencies explicit.
- Do not hide dependencies inside generic containers, service locators, or arbitrary maps.
- Preserve signatures required by interfaces, callbacks, framework contracts, and existing public APIs.
- Avoid consecutive boolean parameters.
- Avoid positional arguments whose meaning cannot be determined at the call site.
- Use named local variables, typed constants, enums, or parameter structs to clarify ambiguous arguments.
- Avoid optional parameters represented through undocumented nil values.
- Use variadic arguments only when the operation naturally accepts a variable number of values.

For example, `func (s *Store) Import(ctx context.Context, tenant, region string, source io.Reader, strict bool, retries int, tags ...string)` has six counted parameters. Adding `dryRun bool` makes seven and requires inspection. Preserve a framework-required signature when an adapter is unnecessary or would hide the contract.

### API design

#### GO-API-SHAPE-001 — API design

- **Modality** Recommended
- **Rule** Make caller contracts, valid states and resource ownership explicit in API shape and documentation.
- **Applicability** Apply when changed Go behavior or its caller contract involves api design.
- **Rationale** Types and documentation eliminate ambiguous uses before they spread across callers.
- **Failure** `func Load(opt map[string]any)` silently accepts misspelled options.
- **Valid** Use a typed request or a few explicit inputs. Return concrete values where callers need no abstraction.
- **Exceptions** An intentionally dynamic adapter may accept flexible input if it immediately checks it.
- **Verification** Compile representative callers and test invalid input, defaults and ownership.

**Detailed guidance**

- Design APIs around actual caller requirements.
- Make common operations straightforward to use correctly.
- Make invalid or ambiguous states difficult to construct.
- Prefer APIs with explicit inputs, outputs, ownership, and lifecycle.
- Do not expose internal implementation details without a caller requirement.
- Do not expose fields that callers must not modify independently.
- Use concrete return types unless an abstraction is part of the intended contract.
- Do not create interfaces merely to hide concrete implementations.
- Keep public APIs small and stable.
- Avoid unnecessary overload-like functions with overlapping responsibilities.
- Do not use `any`, reflection, or dynamically typed maps to emulate optional arguments.
- Distinguish missing values from valid zero values when the contract requires it.
- Document concurrency safety, mutation, ownership transfer, and cleanup responsibilities.
- Preserve public behavior when refactoring internal implementation.

### Functional options

#### GO-API-OPT-001 — Functional options

- **Modality** Recommended
- **Rule** Use typed options for genuinely optional configuration and validate the final state.
- **Applicability** Apply when changed Go behavior or its caller contract involves functional options.
- **Rationale** Validation after application catches interacting options while preserving meaningful defaults.
- **Failure** Passing the required storage dependency as an option with a silently unusable default.
- **Valid** Accept storage directly, apply optional settings, then validate the resulting configuration.
- **Exceptions** An ordinary parameter or declarative config is often simpler.
- **Verification** Test defaults, incompatible options and partial initialization failure.

**Detailed guidance**

- Use functional options for extensible APIs with multiple genuinely optional configuration values.
- Prefer ordinary parameters for small and stable signatures.
- Prefer configuration structs when configuration is primarily declarative or needs serialization.
- Keep required arguments separate from optional configuration.
- Define predictable defaults.
- Apply options before validating the final configuration.
- Return configuration errors explicitly.
- Avoid functional options for every constructor by default.
- Do not introduce options for hypothetical future configuration.
- Prefer typed option functions over arbitrary string-keyed configuration.
- Use an option interface when encapsulation or richer option behavior is required.
- Use function-based options when their simpler implementation is sufficient.
- Do not mutate shared configuration unexpectedly.

### Abstraction and reuse

#### GO-API-REUSE-001 — Abstraction and reuse

- **Modality** Recommended
- **Rule** Reuse behavior only where callers share the same semantics.
- **Applicability** Apply when changed Go behavior or its caller contract involves abstraction and reuse.
- **Rationale** Contracts that merely look alike today can evolve independently.
- **Failure** A generic validation helper merges two policies that have different eligibility rules.
- **Valid** Share a pure calculation with common semantics and keep the policies separate.
- **Exceptions** Small duplication can preserve independence.
- **Verification** Compare inputs, failure modes and reasons to change for each caller.

**Detailed guidance**

- Reuse an existing implementation when it satisfies the same responsibility.
- Extract shared behavior when callers genuinely require the same semantics.
- Do not merge independent business rules merely because their current implementations look similar.
- Prefer limited duplication over an incorrect shared abstraction.
- Avoid generic utility packages without a focused purpose.
- Avoid pass-through wrappers and unnecessary adapters.
- Avoid factories that only forward arguments to constructors.
- Avoid managers, providers, registries, and builders that do not provide meaningful behavior.
- Avoid abstraction layers created solely to make the architecture appear extensible.
- Do not introduce interfaces, helpers, or generic functions solely to satisfy line-count or parameter-count thresholds.
- Keep caller-specific logic with the caller that owns it.
- Introduce abstractions after identifying the concrete responsibility they simplify.

### Dependencies

#### GO-API-DEP-001 — Dependencies

- **Modality** Recommended
- **Rule** Reuse appropriate existing dependencies and expose only necessary dependency types.
- **Applicability** Apply when changed Go behavior or its caller contract involves dependencies.
- **Rationale** New packages add maintenance and compatibility obligations.
- **Failure** Adding a library for string trimming or forwarding all third-party types in a domain API.
- **Valid** Use the standard library or translate external types at a boundary where evolution matters.
- **Exceptions** A required integration may deliberately export its native types.
- **Verification** Inspect imports and module diffs and compile callers.

**Detailed guidance**

- Prefer the standard library when it adequately satisfies the requirement.
- Prefer dependencies already established in the repository.
- Do not add dependencies for trivial operations.
- Do not introduce competing libraries for the same responsibility without a migration requirement.
- Evaluate compatibility, maintenance, transitive dependencies, and operational impact before adding a dependency.
- Keep third-party implementation details behind a boundary when doing so protects application contracts.
- Do not wrap every third-party library automatically.
- Avoid exposing unnecessary third-party types through public application APIs.
- Use the repository's existing dependency management workflow.
- Do not upgrade unrelated dependencies as part of a convention-only change.

### Compatibility

#### GO-API-COMPAT-001 — Compatibility

- **Modality** Mandatory
- **Rule** Preserve existing Go and wire contracts unless an authorized change includes their consumers.
- **Applicability** Apply when changed Go behavior or its caller contract involves compatibility.
- **Rationale** Compiling the edited package proves neither caller compatibility nor wire behavior.
- **Failure** Returning a new generic error for a sentinel callers match or silently changing nil serialization.
- **Valid** Preserve `errors.Is` behavior and documented wire semantics during a refactor.
- **Exceptions** An approved contract change identifies its consumer migration and verification.
- **Verification** Run dependent package tests and comparison cases for errors, wire values and ownership.

**Detailed guidance**

- Preserve existing public API contracts unless explicitly changing them.
- Preserve error classification used by callers.
- Preserve serialization semantics.
- Preserve persisted numeric identifiers.
- Preserve existing resource ownership expectations.
- Preserve cancellation and timeout behavior during refactoring.
- Account for the minimum supported Go version.
- Do not introduce unsupported language features or standard-library APIs.
- Do not make unrelated breaking changes to improve style.
- Document intentional compatibility changes.

## Code style

### Formatting

#### GO-STYLE-FMT-001 — Formatting

- **Modality** Mandatory
- **Rule** Use repository formatting for modified handwritten Go files.
- **Applicability** Apply when changed Go behavior or its caller contract involves formatting.
- **Rationale** Formatting is mechanically reproducible, so style diffs obscure the behavior under review.
- **Failure** A handwritten edit remains listed by `gofmt -l`.
- **Valid** Apply the configured formatter to the scoped files, then check them without write flags.
- **Exceptions** Generated output follows its generator. The repository may choose a different compatible formatter.
- **Verification** Run `gofmt -l` on the scoped files, or the repository's format check. Check import grouping separately.

**Detailed guidance**

- Format every modified Go file with the repository's formatter, defaulting to `gofmt`.
- Use the repository's import formatter, defaulting to `goimports` when available.
- Do not manually align code using spaces or tabs beyond formatter behavior.
- Do not enforce a fixed character limit per line.
- Break long signatures, calls, literals, and expressions when doing so improves readability.
- Use blank lines to separate meaningful stages of a function.
- Avoid excessive vertical whitespace.
- Group related declarations instead of creating unnecessary declaration blocks.

### Naming

#### GO-STYLE-NAME-001 — Naming

- **Modality** Recommended
- **Rule** Use Go identifier idioms and name values by domain role and scope.
- **Applicability** Apply when changed Go behavior or its caller contract involves naming.
- **Rationale** Clear names communicate intent without repeating package or type information.
- **Failure** `getUserId` for an ordinary accessor or `orders.OrderStore` when the package already provides the subject.
- **Valid** `userID` or `orders.Store` for a new API where unambiguous.
- **Exceptions** Required public symbols, generated identifiers, tool-discovered test names, and external contracts.
- **Verification** Read the qualified names at call sites and inspect exports before renaming.

**Detailed guidance**

- Use MixedCaps identifiers without underscores, except where Go tooling, generated code, tests, or external contracts require them.
- Use MixedCaps with initial uppercase for ordinary public identifiers and lowercase for private identifiers. Go exportability is determined by its uppercase Unicode and declaration-scope rules. Capitalization does not export local variables.
- Use descriptive names that communicate purpose rather than implementation details.
- Use short names for local variables with narrow scope.
- Use more descriptive names for variables with wider scope or longer lifetimes.
- Use conventional initialisms consistently: `ID`, `URL`, `HTTP`, `API`, `JSON`, `SQL`, `RPC`, `UUID`, and `TLS`.
- Examples: `userID`, `HTTPClient`, `parseJSON`, `apiURL`.
- Avoid unnecessary abbreviations and invented acronyms.
- Do not repeat package names in exported identifiers when the package already supplies the context.
- Prefer `user.New()` over `user.NewUser()` when unambiguous.
- Prefer `client.Close()` over `client.CloseClient()`.
- Prefer noun-like names for accessors and verb-like names for operations.
- Avoid `Get` prefixes for ordinary field accessors.
- Use `Set` prefixes when a method explicitly changes a property.
- Use meaningful boolean names such as `enabled`, `isReady`, `hasPermission`, and `shouldRetry`.
- Name constants by their purpose, not their literal value.
- Do not use `UPPER_SNAKE_CASE` for ordinary Go constants.
- Do not prefix package-level variables or constants with `_`.
- Name exported sentinel errors with `Err` and unexported sentinel errors with `err`.
- Name custom error types with the `Error` suffix.

### Package and import conventions

#### GO-STYLE-IMPORT-001 — Package and import conventions

- **Modality** Recommended
- **Rule** Use the repository's import grouping and make aliases and import-time side effects intentional.
- **Applicability** Apply when changed Go behavior or its caller contract involves package and import conventions.
- **Rationale** Unusual aliases and hidden registration obscure where types and behavior come from.
- **Failure** A blank import added to silence an unused import, or an unexplained alias that shadows a second package.
- **Valid** Use a blank import for deliberate driver registration in the composition root and the repository's normal grouping.
- **Exceptions** Project grouping overrides the default. Dot imports can be justified in a narrow test convention.
- **Verification** Use the configured import sorter in list/diff mode and inspect registration or initialization behavior.

**Detailed guidance**

- Read imports using the package's declared name and any purposeful alias. File and package naming and placement are structural decisions.
- Group imports into standard library, third-party dependencies, and project modules.
- Use the repository's existing import grouping configuration.
- Avoid dot imports.
- Use blank imports only for intentional registration or initialization side effects.
- Explain non-obvious blank imports.
- Alias imports only to resolve collisions, normalize unsuitable package names, or improve clarity.
- Use consistent aliases for the same package throughout the repository.
- The Go compiler rejects import cycles in each selected build context. Check imports under affected build tags and test contexts.

### Control flow

#### GO-STYLE-FLOW-001 — Control flow

- **Modality** Recommended
- **Rule** Keep the successful execution path clear and extract only meaningful responsibilities.
- **Applicability** Apply when changed Go behavior or its caller contract involves control flow.
- **Rationale** Nesting and misleading extractions hide decisions, effects and exit conditions.
- **Failure** A multi-level success branch conceals the only error exit.
- **Valid** Return immediately on failure and keep the successful path straight-line.
- **Exceptions** Retain nesting when a branch has meaningful local scope or guard-clause conversion would reorder effects.
- **Verification** Trace success and each exit, including cleanup.

**Detailed guidance**

- Keep the successful execution path easy to follow from top to bottom.
- Handle invalid inputs, errors, and terminal conditions early.
- Prefer guard clauses over deeply nested conditional blocks.
- Remove unnecessary `else` blocks after `return`, `continue`, or `break`.
- Keep initialization and validation close to the operations that require them.
- Use `switch` for clear mutually exclusive branches.
- Use type switches when behavior depends on the concrete type of an interface.
- Prefer explicit control flow over clever expressions.
- Avoid deeply nested loops and conditionals when meaningful extraction can simplify them.
- Extract complex conditions into named predicates only when the name communicates meaningful intent.
- Keep business policies visible instead of hiding them behind trivial helpers.
- Do not invert straightforward conditions merely to reduce the number of lines.
- Avoid `goto` unless it provides a demonstrably clearer implementation.
- Avoid `fallthrough` unless the behavior is intentional and clear.
- Do not add unreachable or redundant branches.

### Variables and scope

#### GO-STYLE-SCOPE-001 — Variables and scope

- **Modality** Recommended
- **Rule** Put variables near use and avoid shadowing that masks state.
- **Applicability** Apply when changed Go behavior or its caller contract involves variables and scope.
- **Rationale** A new binding can leave the original value unchanged.
- **Failure** `if v, err := load(); err == nil { use(v) }` when the outer `v` is expected to be populated afterwards.
- **Valid** Use an explicit assignment if the validated outer variable must survive the block.
- **Exceptions** Independent local scopes may reuse familiar short names when ownership is clear.
- **Verification** Trace declarations and assignments at every use. Compilation alone does not detect semantic shadowing.

**Detailed guidance**

- Declare variables close to their first use.
- Keep variable scope as narrow as practical.
- Use `:=` when the inferred type is appropriate.
- Use `var` for zero-value declarations or when an explicit type is required.
- Avoid redundant type declarations.
- Avoid unnecessary intermediate variables that add no semantic meaning.
- Use intermediate variables when they clarify transformations or prevent repeated work.
- Avoid variable shadowing that obscures state or changes behavior.
- Do not shadow predeclared identifiers such as `len`, `cap`, `copy`, `new`, `make`, `error`, or `string`.
- Avoid shadowing imported package names when doing so reduces clarity.
- Use constants for stable values with meaningful semantics.
- Do not replace self-explanatory literals with meaningless constants.
- Do not use variables for values that should be constants.

### Comments and documentation

#### GO-STYLE-DOC-001 — Comments and documentation

- **Modality** Recommended
- **Rule** Document caller-visible semantics and non-obvious rationale near the declaration.
- **Applicability** Apply when changed Go behavior or its caller contract involves comments and documentation.
- **Rationale** Users cannot infer ownership, time units or concurrency guarantees reliably from types alone.
- **Failure** `// Close closes it` without documenting that Close waits or who may call it.
- **Valid** Describe whether Close waits, which resources it owns and whether concurrent calls are allowed.
- **Exceptions** Local logic with clear names rarely merits a restatement.
- **Verification** Compare `go doc` and behavior against callers and tests.

**Detailed guidance**

- Explain intent, rationale, constraints, and invariants.
- Do not restate operations already obvious from the code.
- Document exported APIs that require caller understanding.
- Start declaration documentation with the identifier being documented when appropriate for Go documentation tooling.
- Use complete sentences for documentation.
- Document units, valid ranges, optional values, ownership, mutation, and lifecycle where relevant.
- Document non-obvious concurrency guarantees.
- Explain why unusual implementations or exceptions are necessary.
- Keep comments close to the behavior they describe.
- Keep documentation synchronized with implementation changes.
- Remove obsolete and misleading comments.
- Avoid commented-out production code.
- Use TODO comments for actionable unfinished work, following repository conventions.
- Do not add decorative comments or redundant section banners inside straightforward functions.

## Types and initialization

### Types and type safety

#### GO-TYPE-SAFE-001 — Types and type safety

- **Modality** Mandatory
- **Rule** Validate values and narrowing conversions when the input domain can exceed the target.
- **Applicability** Apply when changed Go behavior or its caller contract involves types and type safety.
- **Rationale** Go numeric conversions can truncate without an error and a single-result type assertion can panic.
- **Failure** `int32(n)` on arbitrary `int64` data or `v.(Order)` from an unvalidated dynamic boundary.
- **Valid** Check bounds before conversion and use `order, ok := v.(Order)` when the type is uncertain.
- **Exceptions** A prior validated bound or established concrete type can discharge the check.
- **Verification** Test adjacent values on both sides of the target range and unexpected dynamic types.

**Detailed guidance**

- Prefer concrete, statically typed values.
- Use `any` only for genuinely dynamic values.
- Prefer named types when values represent distinct domain concepts or must not be accidentally interchanged.
- Use type aliases for compatibility or identity preservation, not to create meaningless synonyms.
- Avoid unnecessary conversions between equivalent representations.
- Perform conversions at system boundaries.
- Account for overflow, truncation, signedness, and precision loss during numeric conversions.
- Do not assume that a conversion preserves the full input range.
- Use explicit-width numeric types when required by persistence, network, or binary contracts.
- Use `int` for ordinary indexes, lengths, and counts unless the domain requires another representation.
- Avoid floating-point values for exact monetary calculations.
- Use checked type assertions when the concrete type is not guaranteed.
- Use type switches for multiple supported concrete types.
- Do not allow externally supplied values to trigger unchecked type assertion panics.
- Use reflection only when static typing, interfaces, and generics cannot reasonably express the requirement.

### Pointers and values

#### GO-TYPE-OWN-001 — Pointers and values

- **Modality** Mandatory
- **Rule** Respect pointer ownership and the non-copying requirements of used synchronization values.
- **Applicability** Apply when changed Go behavior or its caller contract involves pointers and values.
- **Rationale** Copies can sever synchronization or expose internal mutation.
- **Failure** Passing a populated struct with a live mutex by value.
- **Valid** Pass a pointer for synchronized identity or snapshot the data under the lock into a separate value.
- **Exceptions** Standalone immutable values and unused zero-value synchronization objects follow their types' documented semantics.
- **Verification** Run configured copylock analysis and inspect ownership at callers.

**Detailed guidance**

- Use value semantics for small independent values.
- Use pointers when mutation, shared identity, or non-copyable state requires them.
- Do not use pointers solely to avoid copying small values.
- Do not introduce pointers where nil has no meaningful semantics.
- Use pointers for optional values when distinguishing absence from a valid zero value is necessary.
- Pass protobuf messages by pointer.
- Do not copy initialized synchronization primitives, atomic values, or other non-copyable types.
- Do not return pointers to mutable internal state unless shared ownership is intentional.
- Make pointer ownership and mutation expectations clear.
- Check potentially nil values before dereferencing them when the contract permits nil.

### Method receivers

#### GO-TYPE-RECV-001 — Method receivers

- **Modality** Recommended
- **Rule** Choose consistent receivers that preserve mutation, copying and intended method sets.
- **Applicability** Apply when changed Go behavior or its caller contract involves method receivers.
- **Rationale** A value receiver copies fields, and addressable method call shorthand doesn't make a value satisfy a pointer-only interface.
- **Failure** Mutating a value receiver or assigning `T{}` to an interface implemented by `*T`.
- **Valid** Use a pointer receiver and `var _ Interface = (*T)(nil)` where conformance is part of the contract.
- **Exceptions** Mixed receivers need a concrete method-set or ownership reason.
- **Verification** Compile the interface assignment and test mutation or copying behavior.

**Detailed guidance**

- Use pointer receivers when methods modify receiver state.
- Use pointer receivers for types containing non-copyable fields.
- Prefer pointer receivers for large structs when copying would be inappropriate.
- Prefer value receivers for small immutable value types.
- Use consistent receiver semantics for methods belonging to the same type.
- Do not mix pointer and value receivers without a clear reason.
- Account for method sets when implementing interfaces.
- Use short receiver names derived from the receiver type.
- Use the same receiver name consistently for that type.
- Do not use `this`, `self`, or generic receiver names such as `me`.

### Structs and initialization

#### GO-TYPE-INIT-001 — Structs and initialization

- **Modality** Recommended
- **Rule** Use a useful zero value where possible. Otherwise construct a fully valid instance.
- **Applicability** Apply when changed Go behavior or its caller contract involves structs and initialization.
- **Rationale** Publishing a partially initialized value moves the failure away from the cause.
- **Failure** A constructor returns a client before checking required settings.
- **Valid** Validate inputs, acquire dependencies, and return the initialized instance or unwind on error.
- **Exceptions** A documented builder can present an explicit incomplete state until completion.
- **Verification** Exercise zero/default use and each initialization failure.

**Detailed guidance**

- Make the zero value useful when practical.
- Introduce constructors when dependencies, validation, defaults, or invariants require initialization.
- Do not create constructors that provide no value over a struct literal.
- Use keyed struct literals.
- Omit fields whose zero values are intentional unless explicit initialization improves clarity.
- Use `var value Type` for ordinary zero-value struct declarations.
- Prefer `&Type{}` when constructing a pointer to a struct.
- Validate required configuration before returning an initialized object.
- Do not expose partially initialized objects.
- Keep dependencies explicit.
- Distinguish immutable configuration from mutable runtime state.
- Do not add fields that are unused or reserved for hypothetical future features.
- Avoid duplicate state that can become inconsistent.
- Derive values from canonical state when computation is inexpensive and appropriate.

### Embedding and composition

#### GO-TYPE-EMBED-001 — Embedding and composition

- **Modality** Recommended
- **Rule** Use named fields unless promoted methods are intentional API.
- **Applicability** Apply when changed Go behavior or its caller contract involves embedding and composition.
- **Rationale** Explicit fields prevent accidental API and ambiguous method resolution.
- **Failure** Embedding a concrete connection promotes its Close method on a type that does not own it.
- **Valid** Use a private named field and publish only the required methods.
- **Exceptions** Embedding a deliberate interface extension or protocol can be appropriate.
- **Verification** Inspect the method set and check compilation of dependent interfaces.

**Detailed guidance**

- Prefer named fields for implementation dependencies.
- Use embedding only when the promoted behavior is intentionally part of the outer type.
- Do not accidentally expose internal implementation methods through embedding.
- Avoid embedding concrete dependencies in exported structs.
- Do not embed mutexes or other synchronization primitives.
- Keep synchronization fields private.
- Place intentionally embedded fields before ordinary fields.
- Separate embedded fields from ordinary fields with a blank line.
- Do not use embedding to simulate inheritance.
- Avoid composition designs that obscure ownership or introduce unexpected method resolution.

### Interfaces

#### GO-TYPE-IFACE-001 — Interfaces

- **Modality** Recommended
- **Rule** Use narrow interfaces defined around consumer behavior and concrete returns by default.
- **Applicability** Apply when changed Go behavior or its caller contract involves interfaces.
- **Rationale** Small behavioral contracts support substitutability without mirroring a large concrete API.
- **Failure** A new interface copies a repository's entire method set for a consumer that needs only Load.
- **Valid** Use a one-method capability at the call boundary and return the concrete implementation from its constructor.
- **Exceptions** A public extension point or several implementation types may require returning an interface.
- **Verification** Inspect call sites and compile representative substituting implementations.

**Detailed guidance**

- Introduce interfaces when consumers need an abstraction boundary.
- Select interface members according to consumer requirements. Repository structure determines declaration and package placement. Interface size, method sets and return shape are API decisions.
- Prefer small, focused interfaces.
- Do not create interfaces that duplicate the complete method set of a concrete type without a reason.
- Do not create an interface for every struct, service, repository, or constructor.
- Use existing interfaces when their contracts satisfy the requirement.
- Accept interfaces where caller substitution is useful.
- Return concrete implementations by default.
- Return interfaces when hiding implementation details or supporting multiple implementations is an explicit API requirement.
- Pass interfaces directly, not pointers to interfaces.
- Account for typed nil values stored inside interfaces. `var e *ParseError; return e` in a function returning `error` produces a non-nil interface. Return `nil` explicitly on success. A compile-time assertion with `(*Reader)(nil)` intentionally checks the method set and is not a runtime non-nil guarantee.
- Return a real nil interface when no value or error is present.
- Use compile-time interface assertions for intended implementation contracts.
- Place interface assertions near the implementation.
- Do not introduce interface hierarchies solely to imitate object-oriented patterns.
- Do not expose methods that consumers do not need.
- Do not create abstraction boundaries solely to make mocking easier.

Example of an intentional interface assertion:

```go
var _ io.Reader = (*Reader)(nil)
```

### Generics

#### GO-TYPE-GENERIC-001 — Generics

- **Modality** Recommended
- **Rule** Use type parameters when one implementation preserves a useful relationship across types.
- **Applicability** Apply when changed Go behavior or its caller contract involves generics.
- **Rationale** Generic indirection without shared semantics adds constraints and obscures code.
- **Failure** A generic repository framework for one concrete repository.
- **Valid** Use a concrete implementation until there is a real type-parametric operation.
- **Exceptions** A library whose primary purpose is a type-parametric operation may justify generics immediately.
- **Verification** Compare actual instantiations and check constraint errors on supported toolchains.

**Detailed guidance**

- Use generics when the same implementation applies to multiple types without type-specific behavior.
- Prefer ordinary functions when one concrete type satisfies current requirements.
- Prefer interfaces when the abstraction is behavioral rather than type-parametric.
- Use the narrowest type constraint that expresses the required operations.
- Avoid generic type parameters that do not contribute meaningful type safety.
- Do not introduce generic repositories, services, or factories solely to remove superficial duplication.
- Avoid complicated constraints that make APIs harder to understand.
- Do not replace straightforward concrete implementations with generic frameworks.
- Use conventional type parameter names such as `T`, `K`, and `V` where their meaning is obvious.

### Package-level state

#### GO-TYPE-GLOBAL-001 — Package-level state

- **Modality** Recommended
- **Rule** Keep package initialization deterministic and stateful work explicitly owned.
- **Applicability** Apply when changed Go behavior or its caller contract involves package-level state.
- **Rationale** Package initialization runs on import, before app startup can observe errors or control lifecycle.
- **Failure** Creating a connection or background worker from `init()`.
- **Valid** Construct it at startup with explicit dependencies and propagate any error.
- **Exceptions** Deterministic protocol registration and immutable precomputed state can be intentional.
- **Verification** Import the package in a minimal test and check startup/shutdown ownership.

**Detailed guidance**

- Avoid mutable package-level state.
- Do not use hidden singleton dependencies.
- Inject stateful dependencies explicitly.
- Prefer immutable constants and configuration.
- Do not modify package-level functions or variables to replace dependencies during tests.
- Avoid `init()` for application behavior, dependency construction, and resource acquisition.
- Do not perform network requests or start background workers in `init()`.
- Do not rely on initialization order across unrelated files.
- Use explicit initialization functions when startup can fail.
- Allow initialization errors to propagate to the application entry point.
- Keep package initialization deterministic.

## Collections and values

### Slices

#### GO-VAL-SLICE-001 — Slices

- **Modality** Mandatory
- **Rule** Preserve backing-array ownership and nil/empty semantics where observable.
- **Applicability** Apply when changed Go behavior or its caller contract involves slices.
- **Rationale** Slices alias storage. Copies are shallow and append can reuse capacity.
- **Failure** Retaining an input slice the caller reuses or exposing a mutable internal buffer.
- **Valid** Copy at the ownership boundary and separately clone nested mutable values as needed.
- **Exceptions** Transferring or borrowing a slice is valid with an explicit lifetime and mutation contract.
- **Verification** Mutate each side independently and test JSON output for nil/empty values when public.

**Detailed guidance**

- Treat nil slices as valid empty collections.
- Prefer `var items []T` when an empty slice requires no allocation.
- Do not initialize empty slices solely to avoid nil.
- Use `len(slice) == 0` to check emptiness.
- Do not distinguish nil and empty slices unless the contract requires it.
- Preserve nil-versus-empty semantics for serialization.
- Preallocate capacity when the expected number of elements is known and meaningful.
- Use length allocation when elements will be assigned by index.
- Use capacity allocation when elements will be appended.
- Remember that slices may share backing arrays.
- Do not assume that appending always creates independent storage.
- Copy input slices when retaining them would permit unintended caller mutation.
- Copy returned slices when callers must not mutate internal storage.
- Account for nested mutable values when copying.
- Do not retain small subslices of large buffers unnecessarily.
- Do not copy slices defensively when ownership is already clear and independent.

### Maps

#### GO-VAL-MAP-001 — Maps

- **Modality** Mandatory
- **Rule** Initialize writable maps, distinguish absence when meaningful and avoid assumptions about iteration order or concurrency.
- **Applicability** Apply when changed Go behavior or its caller contract involves maps.
- **Rationale** A nil write panics, concurrent mutation is unsafe and iteration order is unspecified.
- **Failure** Comparing output keyed by unsorted iteration, or updating a map during concurrent reads.
- **Valid** Use comma-ok for presence, deterministic sorting when required, and one shared guard for accesses.
- **Exceptions** Unordered output is valid if callers depend on no order.
- **Verification** Test missing versus zero and run the race detector on exercised concurrent paths.

**Detailed guidance**

- Initialize maps before writing to them.
- Use map literals for known initial entries.
- Use `make` for maps constructed incrementally.
- Specify an initial capacity when a useful size estimate is available.
- Use the comma-ok form when missing keys must be distinguished from zero values.
- Do not rely on map iteration order.
- Sort keys when deterministic ordering is required.
- Do not perform unsynchronized concurrent map reads and writes.
- Copy maps at boundaries when independent ownership is required.
- Remember that copying a map does not recursively copy mutable values.
- Do not expose mutable internal maps unintentionally.
- Avoid `sync.Map` unless its access patterns match the actual workload.

### Collections and iteration

#### GO-VAL-ITER-001 — Collections and iteration

- **Modality** Mandatory
- **Rule** Account for range values and variable lifetimes whenever mutation or closures depend on them.
- **Applicability** Apply when changed Go behavior or its caller contract involves collections and iteration.
- **Rationale** The range value can be a copy. Assigned loop variables can still be shared across iterations.
- **Failure** `for _, order := range orders { order.Paid = true }` on a slice of structs.
- **Valid** Mutate `orders[i]` and verify indicated loop-variable semantics for asynchronous closures.
- **Exceptions** Value iteration is appropriate when mutation of the original is not needed.
- **Verification** Read the module or file Go language version and test distinct captured values and mutation.

**Detailed guidance**

- Prefer slices for ordered collections.
- Prefer maps for keyed lookup and membership checks.
- Use `map[T]struct{}` for sets when appropriate.
- Use ordinary `range` loops when they communicate the operation clearly.
- Use index-based loops when indexes or in-place mutation are required.
- Account for value copying during iteration.
- Do not assume that modifying a ranged value modifies the original collection element.
- Account for the effective Go language version when closures capture loop variables. On Go 1.22 language semantics and later, loop variables declared by the loop (`:=`) are per iteration. An existing variable assigned with `=` is still shared. Pass the value as a parameter or explicitly rebind it where necessary. Taking a range value's address still points at its copy, not at the collection element.
- Avoid repeated linear searches when a keyed structure clearly fits the access pattern.
- Do not introduce additional collection representations without a demonstrated need.

### Enums and domain values

#### GO-VAL-ENUM-001 — Enums and domain values

- **Modality** Mandatory
- **Rule** Preserve identities of persisted and transmitted enums and handle unknown inputs intentionally.
- **Applicability** Apply when changed Go behavior or its caller contract involves enums and domain values.
- **Rationale** Renumbering rewrites meaning in existing data and future producers may add values.
- **Failure** Inserting an `iota` entry above a value already stored in the database.
- **Valid** Keep stable explicit values and define validation or forward-compatible handling at the boundary.
- **Exceptions** Internal sequential values with no wire or persistence identity can use `iota`.
- **Verification** Decode older records and test unknown values.

**Detailed guidance**

- Use named types with typed constants for meaningful finite value sets.
- Reserve zero for unknown, unspecified, or invalid states by default.
- Use zero as a meaningful default only when the domain explicitly defines that behavior.
- Use `iota` for internal sequential constants whose numeric identities are not externally significant.
- Use explicit numeric values when constants are persisted or serialized.
- Never renumber externally visible enum values unintentionally.
- Do not reorder `iota` declarations when their values are part of an existing contract.
- Validate enum values received from external systems.
- Account for unknown values introduced by future API versions.
- Prefer descriptive domain values over ambiguous boolean flags.
- Do not assume a named integer type automatically prevents invalid values.

### Strings and bytes

#### GO-VAL-TEXT-001 — Strings and bytes

- **Modality** Mandatory
- **Rule** Use the text unit required by the contract and preserve valid slicing boundaries.
- **Applicability** Apply when changed Go behavior or its caller contract involves strings and bytes.
- **Rationale** Byte length, rune count and grapheme clusters give different answers.
- **Failure** Slicing a UTF-8 display name at an arbitrary byte index when the limit is characters.
- **Valid** For a byte budget, truncate at a valid UTF-8 boundary. For a user-visible character budget use the contract's grapheme semantics.
- **Exceptions** Byte offsets are correct for byte-oriented binary formats.
- **Verification** Test multi-byte, combining and invalid inputs as applicable.

**Detailed guidance**

- Use strings for textual data and byte slices for mutable or binary data.
- Use raw string literals when they reduce unnecessary escaping.
- Account for Unicode when indexing, counting, slicing, or truncating text.
- Distinguish byte length from rune count.
- Do not assume that arbitrary byte offsets correspond to character boundaries.
- Use the `strings`, `bytes`, and `strconv` packages where they express the operation directly.
- Avoid repeated string-to-byte conversions inside loops.
- Use `strings.Builder` for incremental string construction when repeated concatenation would cause avoidable allocation.
- Prefer ordinary concatenation for a small fixed number of strings.
- Do not introduce builders for trivial expressions.
- Use `strconv` for straightforward numeric conversions.
- Do not use `fmt.Sprintf` merely to convert one integer to a string.

### Formatting strings

#### GO-VAL-FMT-001 — Formatting strings

- **Modality** Mandatory
- **Rule** Use the correct format verb and pass dynamic text as data.
- **Applicability** Apply when changed Go behavior or its caller contract involves formatting strings.
- **Rationale** A format mismatch produces incorrect diagnostics and may lose context.
- **Failure** `fmt.Printf(message)` when message can contain percent signs.
- **Valid** `fmt.Print(message)` or `fmt.Printf("%s", message)`.
- **Exceptions** A deliberately supported format-string API owns the format and arguments together.
- **Verification** Use the configured printf analyzer and a percent-containing example.

**Detailed guidance**

- Use explicit format strings.
- Treat external or dynamically supplied text as data, not as a format string.
- Match format verbs to argument types.
- Use `Print`-style functions when no formatting is required.
- Use `Printf`-style functions when formatting is required.
- Name custom formatting functions with an `f` suffix when they follow Printf semantics.
- Keep formatting behavior compatible with static analysis.
- Do not construct intermediate formatted strings when the target API already accepts a format string and arguments.

### Time and duration

#### GO-VAL-TIME-001 — Time and duration

- **Modality** Mandatory
- **Rule** Keep time units and calendar semantics explicit.
- **Applicability** Apply when changed Go behavior or its caller contract involves time and duration.
- **Rationale** A calendar day can be 23 or 25 hours in a local zone. Equality of `time.Time` representations can differ from equality of instants.
- **Failure** Using `t.Add(24*time.Hour)` to implement tomorrow at local midnight or comparing external instants with `==`.
- **Valid** Use a specified location and calendar arithmetic for civil days, durations for elapsed intervals, and `Time.Equal` for instants.
- **Exceptions** A rolling 24-hour interval intentionally uses elapsed duration.
- **Verification** Test DST boundaries, expired deadlines and round-tripped timestamps.

**Detailed guidance**

- Use `time.Time` for points in time.
- Use `time.Duration` for elapsed time, intervals, and timeouts.
- Express durations with explicit units such as `5*time.Second`.
- Do not represent internal durations as ambiguous integer values.
- Use `Time.Equal`, `Before`, and `After` for instant comparisons.
- Use `Sub`, `Since`, and `Until` for elapsed-time calculations.
- Use `Add` for elapsed durations.
- Use `AddDate` for calendar-based calculations.
- Do not assume that a calendar day always contains 24 hours.
- Do not assume that calendar months have fixed durations.
- Make timezone requirements explicit.
- Use UTC for canonical timestamps when appropriate.
- Preserve the relevant business timezone for calendar-based rules.
- Convert external timestamps and durations at system boundaries.
- Include units in names when numeric time representations are required by external contracts.
- Avoid repeated calls to `time.Now()` within one logical decision when a single reference instant is required.
- Inject a clock or pass an explicit time value when deterministic testing is necessary.

## Testing and performance

### Testing

#### GO-TEST-ISO-001 — Testing

- **Modality** Mandatory
- **Rule** Keep tests deterministic, isolated and able to observe failure in the code under test.
- **Applicability** Apply when changed Go behavior or its caller contract involves testing.
- **Rationale** Global state and sleeps hide races, and unchecked prerequisites invalidate later assertions.
- **Failure** `t.Parallel()` in a test using `t.Setenv`, or a fake that reproduces the production algorithm as its oracle.
- **Valid** Use `t.Cleanup` and `t.TempDir`, assert independent expected values and synchronize asynchronous operations.
- **Exceptions** Opt-in integration tests can use real I/O with controlled fixtures and bounded observation.
- **Verification** Run targeted tests in isolation and with `-shuffle=on` or race checks when relevant.

**Detailed guidance**

- Use the repository's established test framework.
- Prefer the standard `testing` package when no alternative is established.
- Test observable behavior instead of internal implementation details.
- Keep tests deterministic.
- Make individual tests independently runnable.
- Do not depend on test execution order.
- Do not depend on shared mutable global state.
- Use table-driven tests when multiple cases exercise the same behavior.
- Use named subtests when cases share a common test structure.
- Do not force unrelated scenarios into one test table.
- Use descriptive test and case names.
- Include meaningful success, failure, and boundary cases.
- Check errors before assertions that depend on successful execution.
- Use fatal assertions when subsequent checks cannot safely continue.
- Use nonfatal assertions when independent checks can still provide useful diagnostics.
- Include sufficient expected and actual values in failure messages.
- Do not duplicate the production algorithm to calculate expected test results.
- Avoid testing incidental implementation details.
- Prefer real lightweight implementations or focused fakes when they provide reliable behavior.
- Use mocks when interaction behavior is itself relevant.
- Do not over-specify call order or incidental arguments.
- Do not create production interfaces solely for mocking.
- Keep test helpers focused and mark assertion helpers with `t.Helper()`.
- Use `t.Cleanup` for test-owned cleanup when appropriate.
- Use `t.TempDir` for temporary test files.
- Use isolated configuration and environment changes.
- Do not use real external production services in unit tests.
- Do not use fixed sleeps to wait for asynchronous behavior.
- Coordinate concurrent tests using explicit synchronization and bounded waits.
- Use parallel tests only when their state and dependencies are isolated.
- Do not use parallel tests when modifying shared process state. `t.Setenv` cannot be used in a parallel test or under a parallel ancestor. Test file placement belongs to package/build structure. Choose black-box assertions where the public behavior is sufficient and same-package access when necessary to observe an otherwise inaccessible invariant.
- Use a controlled clock or explicit time inputs for time-dependent behavior.
- Use comparison mechanisms appropriate to the data type and contract.
- Do not compare complex values through formatted strings.
- Use protobuf-aware comparison for protobuf messages.
- Preserve important nil-versus-empty distinctions when testing serialized contracts.

### Performance

#### GO-PERF-PROFILE-001 — Performance

- **Modality** Recommended
- **Rule** Base Go allocation and resource optimizations on representative measurements.
- **Applicability** Apply when changed Go behavior or its caller contract involves performance.
- **Rationale** A faster microbenchmark can mask aliasing, worse throughput or production-tail latency.
- **Failure** Remove a defensive copy solely because it appears in the heap profile.
- **Valid** Verify ownership before removing a copy and compare allocations and throughput on the representative path.
- **Exceptions** Simple direct improvements can be appropriate without making a quantitative performance claim.
- **Verification** Use benchmarks and relevant CPU, memory or blocking profiles and track correctness tests.

**Detailed guidance**

- Prioritize correctness and readability before micro-optimization.
- Investigate performance using representative benchmarks, profiling, or production evidence.
- Do not introduce complex optimization solely based on assumptions.
- Choose data structures according to actual access patterns.
- Avoid unnecessary repeated computation.
- Avoid repeated parsing, formatting, or serialization when results can be safely reused.
- Preallocate slices and maps when a meaningful size estimate is available.
- Avoid repeated string and byte conversions in loops.
- Avoid unnecessary allocations and copies in measured hot paths.
- Do not remove necessary ownership copies solely to reduce allocation.
- Prefer `strconv` over general-purpose formatting for simple conversions.
- Reuse expensive clients and reusable resources where their contracts allow it.
- Avoid pooling ordinary objects without demonstrated allocation pressure.
- Use `sync.Pool` only for appropriate temporary reusable objects.
- Do not rely on pooled objects remaining available.
- Do not sacrifice correctness, cancellation, or resource cleanup for performance.
- Avoid `unsafe` unless the requirement cannot reasonably be satisfied otherwise and the invariants are documented and verified.

### Benchmarks and fuzzing

#### GO-TEST-BENCH-001 — Benchmarks and fuzzing

- **Modality** Recommended
- **Rule** Use representative benchmarks and isolated deterministic fuzz targets with a meaningful oracle.
- **Applicability** Apply when changed Go behavior or its caller contract involves benchmarks and fuzzing.
- **Rationale** Setup costs and weak oracles give misleading performance and correctness evidence.
- **Failure** Measuring database initialization in every iteration of an in-memory function benchmark.
- **Valid** Move setup outside the measured region and fuzz parser inputs against a defined invariant.
- **Exceptions** For a startup benchmark, initialization is the work under test.
- **Verification** Run comparative benchmarks with equivalent environments and record fuzz corpus, runtime and result.

**Detailed guidance**

- Benchmark behavior representative of actual workloads.
- Separate benchmark setup from measured operations.
- Use benchmark APIs supported by the project's Go version.
- Report allocations when allocation behavior is relevant.
- Do not benchmark unrelated setup accidentally.
- Ensure benchmark results are not invalidated by unused computations.
- Compare implementations under equivalent conditions.
- Do not claim performance improvements without supporting measurements.
- Use fuzz tests for parsers, decoders, validation, and transformations exposed to broad input domains.
- Keep fuzz targets deterministic and isolated.
- Preserve meaningful regression inputs discovered through fuzzing.
