# Node.js Code Structure (fixed skill)

Applies to: new and changed Node.js or TypeScript back-end code in this run — where the code goes: packages, files, layers and size. Skip it when the change has no such code. The repository's own rules come first where they keep correctness, safety and compatibility; record any departure from this skill with its reason. In a review, cite the section a finding rests on; a broken mandatory rule is `blocking`. For the practice it covers, this fixed skill replaces any installed skill of the same kind.

Source: Node.js Code Structure, foundation version 1.0.

## Purpose

Define responsibility, placement, dependency direction, and safe splits for Node.js and TypeScript backends.

## Scope

Use during design, implementation, reorganization, or structural inspection. Resolve the repository's actual entry points, framework, import and test conventions before applying a default layout.

## Non-goals

This convention supplies structural criteria. The calling task supplies its execution, scope, and authorization.

## Core principles

Separate app construction from port binding and process lifecycle. Preserve the package entry points and evaluate the actual import graph, including package export conditions and initialization effects.

## Mandatory rules

Check the current line count before extending an existing handwritten source or test file. After formatting, count each new or modified handwritten source and test file, including untracked files. The cap is **512 physical lines per file**. Count blank lines, comments, and any final unterminated line. Confirm genuine generated output from its generator or source of truth. Handwritten generators, templates, adapters, and tests follow the cap.

Use the repository's equivalent check or assign `file` to one path and run this per file. Output is the count. Zero exit means at most 512 lines when the read succeeded. Read errors leave the count unverified.

```sh
LC_ALL=C awk 'END { print NR; if (NR > 512) exit 1 }' < "$file"
```

Inspect functions and methods over **60 physical lines** and classes over **200 physical lines**. Check for a separate rule, workflow step, or integration. Record a concrete extraction or why the unit is cohesive enough to keep intact. A structure-only split preserves public entry points, caller-visible behavior, initialization and side-effect order, and any existing transaction boundaries.

## Recommended practices

Keep business decisions in use cases and wire implementations at the composition root. Colocate tests where the runner supports it.

## Applicability and exceptions

Use the layout below where the project follows it or lacks an established layout. Follow a documented or consistently established project alternative, including required framework file names and locations. Apply the size rules to files this change adds or edits. An untouched legacy file can be a cleanup opportunity when evaluating the existing layout.

## Example layout

```text
package.json            # Package metadata, module format, dependencies, and scripts
src/
  server.ts             # Process entry point, startup, and shutdown
  app.ts                # Application construction and dependency wiring
  config/               # Configuration loading and validation
  handlers/             # Transport input and output mapping
  usecases/             # Business rules, decisions, and workflow orchestration
  services/             # Technical capabilities and external integrations
  repositories/         # Persistence and data access
  lib/                  # Generic, reusable technical code
migrations/             # Database schema migrations, when used
```

Use the configured module format and extensions. Create directories as they earn a distinct responsibility.

## Sections

| Reference | Use when |
| --- | --- |
| layers-and-modules.md | Choosing ownership, placing entry points, or changing import boundaries |
| files-and-naming.md | Placing source, tests, declarations or shared code |
| size-generated-and-verification.md | Measuring changes, confirming generated provenance, or splitting code |

## Verification

Inspect the affected import and call paths and compare entry points and behavior with the original. Recount after final formatting and run the repository's relevant type check or build and targeted tests. Use non-mutating check modes when the calling task authorizes inspection only.

## Node.js Layers and Modules

Read directory names as defaults. Map framework-provided routers, controllers, plugins, and injectable providers to their actual responsibilities.

#### NODE-STRUCT-LAYER-001 — Business rules belong to use cases

- **Modality** Mandatory
- **Rule** Handlers parse and validate the transport shape, call use cases, and map results to responses or acknowledgments. Use cases own business rules, decisions, and workflows. Services own technical capabilities; repositories own storage queries and mapping. `lib/` holds feature-independent technical code.
- **Rationale** Rules embedded in handlers or repositories cannot be reused by other entry points (jobs, consumers) and drift between them.
- **Failure** An Express handler computes discounts; a repository decides whether a refund is allowed.
- **Valid** `handlers/cancelOrderHandler.ts` validates the body and calls `usecases/cancelOrder.ts`.
- **Exceptions** Transport-level validation in handlers; persistence constraints in repositories and the schema.
- **Verification** Inspect handler, service, and repository changes for business conditionals.

#### NODE-STRUCT-LAYER-002 — Acyclic imports; lower layers independent of use cases

- **Modality** Mandatory
- **Rule** Keep the import graph acyclic. Handlers call use cases; use cases reach services and repositories through capabilities supplied by app wiring. Services and repositories never import use cases or handlers.
- **Rationale** A CommonJS cycle can expose a partially initialized exports object. An ESM cycle can cause a read before a lexical binding initializes. Other cycles may currently run but couple startup to evaluation order.
- **Failure** `repositories/orderRepository.ts` imports a type and helper from `usecases/cancelOrder.ts`.
- **Valid** The use case declares the repository capability it needs; `app.ts` passes the implementation.
- **Exceptions** None.
- **Verification** Trace imports, require calls, dynamic loads used by the feature, and aliases or barrel re-exports. Separate runtime edges from erased `import type` edges while still evaluating layering constraints on both. Use configured tooling with the repository's extensions, aliases and conditions, and run an integration probe against the supported runtime entry point.

#### NODE-STRUCT-APP-001 — Separate app construction from process startup

- **Modality** Mandatory
- **Rule** `app.ts` constructs the application and wires dependencies; `server.ts` owns process startup and shutdown. Load and validate configuration during startup. App construction must be callable without binding a port.
- **Rationale** Tests and alternative entry points need the app without side effects; invalid configuration must fail at startup, not on the first request.
- **Failure** `app.ts` calls `listen()` at import time; configuration read lazily inside a handler.
- **Valid** `createApp(config, deps)` returns the app; `server.ts` validates config, calls `createApp`, then `listen`.
- **Exceptions** Frameworks whose documented entry point combines both; keep the separation inside the framework's hooks.
- **Verification** Exercise the app factory in an isolated process without binding a port, then exercise the actual process entry point in a permitted local environment. Observe validation before resource creation, registration order, and shutdown ownership. Preserve signal handler and connection cleanup timing.

#### NODE-STRUCT-LAYER-003 — Intermediate modules must own something

- **Modality** Recommended
- **Rule** Add an intermediate module only when it owns behavior or a boundary callers need. Group files by feature or responsibility within each layer.
- **Rationale** Forwarding modules add indirection without value.
- **Failure** `services/orderService.ts` whose functions only re-call repository functions.
- **Valid** A service that wraps an external API with retries and mapping.
- **Exceptions** None.
- **Verification** Inspect new modules for owned behavior.

## Node.js Files, Naming, and Placement

#### NODE-STRUCT-FILE-001 — Naming

- **Modality** Recommended
- **Rule** Lowercase folder names; `camelCase` for operation modules, functions, and variables (`createOrder.ts`, `createOrder`, `orderId`); `PascalCase` for types and classes (`OrderRepository`). Follow the project's language and file extensions.
- **Rationale** Predictable names make module purpose and exported kind obvious.
- **Failure** `Create_Order.ts`; `order_repository` class.
- **Valid** `usecases/createOrder.ts` exporting `createOrder`.
- **Exceptions** Repository or framework conventions (for example file-based routing).
- **Verification** Inspect names in the diff; lint naming rules where configured.

#### NODE-STRUCT-FILE-002 — Minimal exports, stable entry points

- **Modality** Recommended
- **Rule** Export the supported operations and types other modules consume. Preserve `package.json` `main`, public `exports` subpaths and conditions, and the resolved runtime module format. The nearest package scope and the file extension can change how emitted JavaScript is loaded.
- **Rationale** Every export is an API other modules can come to depend on.
- **Failure** Exporting internal helpers for a test; changing `exports` in a structure-only change.
- **Valid** Tests exercise the public operation; helpers stay module-private.
- **Exceptions** None for structure-only changes.
- **Verification** Compare supported subpaths and conditions before and after. Use the built artifact and test real consumers through each applicable `import` or `require` entry point. Type-checking source aliases alone does not establish runtime resolution. If adding `exports` to a legacy package, first inventory supported deep imports because new encapsulation may block them.

#### NODE-STRUCT-FILE-003 — Declaration placement and order

- **Modality** Recommended
- **Rule** Keep transport schemas with handlers, dependency interfaces with the consuming use cases, and row types and mappings with repositories. Default order: imports, types and constants, the public operation or main class, private helpers; preserve required directives and initialization order.
- **Rationale** Placement next to the owner keeps changes local.
- **Failure** A shared `types.ts` holding unrelated schemas from every layer.
- **Valid** `handlers/createOrderHandler.ts` declares its request schema.
- **Exceptions** A shared type belongs to its contract owner or a focused feature-independent module when multiple consumers genuinely share its meaning. Keep storage row types private to persistence.
- **Verification** Inspect new type placement.

#### NODE-STRUCT-FILE-004 — Import groups and side-effect order

- **Modality** Recommended
- **Rule** Group Node.js built-ins, third-party, and project imports; follow the repository's import sorter; preserve the order of side-effect imports where it matters.
- **Rationale** Reordering side-effect imports (polyfills, instrumentation) changes runtime behavior.
- **Failure** Moving `import './tracing'` below the HTTP framework import.
- **Valid** Instrumentation imported first, then the rest sorted.
- **Exceptions** None.
- **Verification** Run the repository's lint/sort check in non-mutating mode.

#### NODE-STRUCT-TEST-001 — Test placement

- **Modality** Recommended
- **Rule** Colocate module tests when the runner supports it, named after the subject (`createOrder.test.ts`); group cases by workflow or contract; keep multi-layer paths in the integration suite.
- **Rationale** Colocated tests move with code and reveal untested modules.
- **Failure** Unit tests for one use case spread across unrelated suites.
- **Valid** `usecases/createOrder.test.ts` next to `createOrder.ts`.
- **Exceptions** Runner constraints.
- **Verification** Inspect test placement.

### Source documentation

These references describe package resolution and built-in runner behavior. The rules above supply the local placement and compatibility guidance. [Node.js packages](https://nodejs.org/api/packages.html) · [Node.js test runner](https://nodejs.org/api/test.html)

## Node.js Code Size, Generated Code, and Verification

The size limits are identical to the shared code-size standard.

#### NODE-STRUCT-SIZE-001 — 512-line file cap

- **Modality** Mandatory (hard limit)
- **Rule** Every new or edited handwritten source or test file is at most 512 physical lines after formatting, counting comments, blank lines, and a final line without a trailing newline. Split an edited file over the cap by responsibility.
- **Rationale** Large modules mix handlers, workflows, and queries and become unreviewable.
- **Failure** An edited `orders.ts` registering routes, implementing workflows, and querying the database at 700 lines.
- **Valid** Split along layer boundaries per the split procedure above.
- **Exceptions** Generated output; files the change leaves unmodified.
- **Verification** Use the one-file count in the entry point after formatting. Include untracked handwritten source and tests.

#### NODE-STRUCT-SIZE-002 — 60-line function and 200-line class inspection thresholds

- **Modality** Mandatory inspection above the stated threshold. Length is an advisory signal for the split decision.
- **Rule** Inspect functions and methods over 60 physical lines and classes over 200 physical lines for a separate rule, workflow step, or integration to extract; keep related behavior together when a split would fragment one responsibility.
- **Rationale** Size signals possible mixed responsibilities; it does not prove them.
- **Failure** Extracting arbitrary helpers from a cohesive function to meet the number.
- **Valid** Extracting a pricing rule from a long checkout workflow.
- **Exceptions** Confirmed generated output is exempt. A cohesive implementation, including a declarative table or data class where applicable, can stay intact after inspection.
- **Verification** Measure and record the inspection outcome.

#### NODE-STRUCT-GEN-001 — Regenerate generated code

- **Modality** Mandatory
- **Rule** Identify generated API clients, schema types, and ORM clients by the repository's directory or suffix. Change the schema or generator input and regenerate. Keep handwritten adapters with their integration or repository. Generated output is exempt from the file cap; generator code and adapters are not.
- **Rationale** Hand edits are overwritten and diverge from the schema.
- **Failure** Editing a generated Prisma or OpenAPI client by hand.
- **Valid** Edit the schema, regenerate, inspect the input and regenerated output together.
- **Exceptions** None.
- **Verification** Establish the generator, inputs and version from repo configuration. Compare regenerated output in a disposable checkout using the project's supported command. Apply the cap to a handwritten adapter even when it sits beside generated files.

#### NODE-STRUCT-SPLIT-001 — Splits preserve contracts and transactions

- **Modality** Mandatory
- **Rule** A structure-only split keeps entry points and public exports stable and preserves paths, middleware order, status codes, response shapes, which writes share a transaction, and how callers handle errors and retries. Keep startup and shutdown order at the process entry point.
- **Rationale** Reordered middleware or regrouped writes silently change behavior.
- **Failure** A split that registers authentication middleware after the routes it protected.
- **Valid** Route registration extracted to `registerOrderRoutes.ts` with the same order.
- **Exceptions** None for structure-only changes.
- **Verification** Run the applicable type check and existing tests of routes, startup, and affected workflows. Diff route and middleware order. Test the built entry point and supported module conditions if a path changed. Check what scripts write before running them on an inspection-only target. `tsc --noEmit` prevents JavaScript and declaration emission, and incremental or build-mode runs can still write `.tsbuildinfo`. Use the repository's non-mutating check or an isolated checkout.

### Worked split

1. **Handlers and route registration.** Group handlers by operation or closely related endpoints. Keep request parsing, transport validation, and response mapping in the handler. Move rules and workflows to their use cases, and wire existing handlers through the router. Preserve paths, middleware order, status codes, and response shapes.
2. **Use cases.** Give distinct workflows their own modules, such as creating and cancelling an order. If a workflow has a distinct business rule or calculation, extract it into a named function or nearby module. Keep orchestration, the transaction boundary, and the ordering of side effects visible in the workflow that owns them.
3. **Services and repositories.** Split external integrations by capability or client. Split persistence by the records and operations it owns, such as order writes and a separately maintained reporting query. Keep transport and database mapping next to the integration or query that uses it. Preserve which writes share a transaction and how callers handle errors and retries.
4. **Application wiring and tests.** Extract route registration or dependency construction by feature when `app.ts` grows. Keep startup and shutdown order at the process entry point. Split a large test file by workflow or contract, and put shared fixtures next to the suites that use them.

For example, split an oversized `orders.ts` that registers routes, implements creation and cancellation, and queries the database along the existing layer boundaries.

```text
handlers/registerOrderRoutes.ts       # Register the existing endpoints and middleware
handlers/createOrderHandler.ts        # Map the create request and response
handlers/cancelOrderHandler.ts        # Map the cancel request and response
usecases/createOrder.ts               # Apply creation rules and coordinate atomic writes
usecases/cancelOrder.ts               # Apply cancellation rules and coordinate updates
repositories/orderRepository.ts      # Implement order reads and writes
```

Keep entry points and public exports stable for a structure-only change. If a repository module still exceeds the limit, identify independent queries or write operations that can move while continuing to use the same database client or transaction supplied by the caller.
