# Go Code Structure (fixed skill)

Applies to: new and changed Go code in this run — where the code goes: packages, files, layers and size. Skip it when the change has no such code. The repository's own rules come first where they keep correctness, safety and compatibility; record any departure from this skill with its reason. In a review, cite the section a finding rests on; a broken mandatory rule is `blocking`. For the practice it covers, this fixed skill replaces any installed skill of the same kind.

Source: Go Code Structure, foundation version 1.0.

## Purpose

Define responsibility, placement, dependency direction, and safe splits for Go modules and services.

## Scope

Use during design, implementation, reorganization, or structural inspection. Resolve the repository's actual entry points, framework, import and test conventions before applying a default layout.

## Non-goals

This convention supplies structural criteria. The calling task supplies its execution, scope, and authorization.

## Core principles

Use `internal/` for application packages and `cmd/` for executable composition. Keep business decisions in their application owner. Check reciprocal imports, Go `internal` visibility and package initialization when moving code.

## Mandatory rules

Check the current line count before extending an existing handwritten source or test file. After formatting, count each new or modified handwritten source and test file, including untracked files. The cap is **512 physical lines per file**. Count blank lines, comments, and any final unterminated line. Confirm genuine generated output from its generator or source of truth. Handwritten generators, templates, adapters, and tests follow the cap.

Use the repository's equivalent check or assign `file` to one path and run this per file. Output is the count. Zero exit means at most 512 lines when the read succeeded. Read errors leave the count unverified.

```sh
LC_ALL=C awk 'END { print NR; if (NR > 512) exit 1 }' < "$file"
```

Inspect functions and methods over **60 physical lines**. Check for a distinct calculation, policy, or workflow step. Record a concrete extraction or why the unit is cohesive enough to keep intact. A structure-only split preserves public entry points, caller-visible behavior, initialization and side-effect order, and any existing transaction boundaries.

## Recommended practices

Default to existing layer or feature boundaries. Put the capability interface at its consumer, and keep tests and helpers near their owning package.

## Applicability and exceptions

Use the layout below where the project follows it or lacks an established layout. Follow a documented or consistently established project alternative, including required framework file names and locations. Apply the size rules to files this change adds or edits. An untouched legacy file can be a cleanup opportunity when evaluating the existing layout.

## Example layout

```text
cmd/*/main.go           # Executable entry points and dependency wiring
config/config.go        # Configuration types and loading
config/default.yaml     # Default configuration values
deploy/                 # Deployment and observability assets
docs/                   # Project and generated API documentation
internal/handlers/      # Transport handling and input/output mapping
internal/usecases/      # Business rules, decisions, and workflow orchestration
internal/services/      # Technical capabilities and external integrations
internal/repositories/  # Persistence and data access
internal/models/        # Shared application and persistence models
internal/constants/     # Shared application constants
internal/middlewares/   # Transport middleware and interceptors
migrations/             # Database schema migrations
pb/                     # Generated Go, gRPC, and gateway code
pkg/                    # Generic, reusable technical packages
proto/                  # Protobuf service and message definitions
specs/yyyy-MM-dd-[<brief>]/
  01-overview.md
  02-architecture.md
  xx-seq-[<brief-sequence-diagram>].md
go.mod                  # Go module definition and dependencies
go.work                 # Local Go workspace, when used
```

## Sections

| Reference | Use when |
| --- | --- |
| layers-and-dependencies.md | Choosing ownership, placing entry points, or changing import boundaries |
| files-and-naming.md | Placing source, tests, declarations or shared code |
| size-generated-and-verification.md | Measuring changes, confirming generated provenance, or splitting code |

## Verification

Inspect the affected import and call paths and compare entry points and behavior with the original. Recount after final formatting and run the repository's relevant type check or build and targeted tests. Use non-mutating check modes when the calling task authorizes inspection only.

## Go Layers and Dependencies

The folder names below describe the example layout. For a domain-first or framework layout, map the existing packages to their responsibilities before judging direction or placement.

#### GO-STRUCT-LAYER-001 — Business decisions belong to usecases

- **Modality** Mandatory
- **Rule** Business rules, decisions, and workflow orchestration live in `internal/usecases/`. Handlers only handle transport and map inputs and outputs; services provide technical capabilities and integrations; repositories handle persistence; `pkg/` holds generic technical code. None of them contains business logic.
- **Rationale** Business rules scattered across transport and persistence code cannot be tested or changed in one place, and the same rule drifts between call sites.
- **Failure** A handler decides whether an order may be cancelled; a repository query encodes a pricing rule; a service chooses a workflow branch.
- **Valid** The handler parses the request and calls `CancelOrder`; the use case checks the state and coordinates repository and service calls.
- **Exceptions** Transport shape validation lives in handlers. A repository can implement an application-specified predicate or an atomic guarded write, and schema constraints protect persisted invariants. Trace the predicate back to the application owner and distinguish evaluating the predicate atomically from independently deciding policy.
- **Verification** Trace the entry point through business decisions and storage. Compare alternative entry points, including jobs or consumers, for consistent policy.

#### GO-STRUCT-LAYER-002 — Acyclic, downward dependencies

- **Modality** Mandatory
- **Rule** Package dependencies are acyclic. Lower-level packages never import higher-level ones: services and repositories never import usecases; `pkg/` never imports `internal/`.
- **Rationale** Upward imports create cycles (which Go rejects) or hidden coupling that blocks independent testing and reuse.
- **Failure** `internal/repositories` imports `internal/usecases` for a type; `pkg/retry` imports an application model.
- **Valid** Shared types needed by several layers live in `internal/models/`; interfaces live in the consuming package.
- **Exceptions** A project's documented dependency model can have different layer names or adjacency. Go prohibits import cycles in every build context.
- **Verification** Inspect direct imports with `go list -mod=readonly -json` on the affected packages and applicable tags and targets. Include test imports. Inspect the Go `internal` rule for cross-module moves: callers must be within the tree rooted at the parent directory of `internal`. Run the relevant builds or tests, and check architectural direction separately because an acyclic graph can still point the wrong way.

#### GO-STRUCT-LAYER-003 — No pass-through layers, no nested layer packages

- **Modality** Mandatory
- **Rule** Keep `.go` files directly in each layer package without nested packages inside layers. Do not add layers that only forward calls, and do not force every operation through every layer.
- **Rationale** Pass-through layers add indirection without owning behavior; nested layer packages fragment a layer and invite cycles.
- **Failure** A `services/order_service.go` whose methods only call the repository with the same arguments; `internal/usecases/orders/create/`.
- **Valid** A handler that needs only a read calls the use case that owns the read; a sibling package is added only for a distinct responsibility not covered by existing packages.
- **Exceptions** A sibling package for a distinct responsibility, or nesting in an established repository layout with a real boundary. An adapter that owns translation, dependency selection, or lifecycle also earns its boundary.
- **Verification** Inspect new packages and wrappers for owned behavior.

#### GO-STRUCT-LAYER-004 — `pkg/` is for reusable technical code only

- **Modality** Mandatory
- **Rule** Reserve `pkg/` for generic technical packages intended for reuse outside the module. Application-specific code stays in `internal/`.
- **Rationale** `pkg/` has no special visibility in Go. It signals reuse in this layout. `internal/` provides the import boundary.
- **Failure** `pkg/orders` containing order rules.
- **Valid** `pkg/backoff`, a generic retry helper with no application types.
- **Exceptions** None.
- **Verification** Inspect `pkg/` imports and types for application concepts.

#### GO-STRUCT-LAYER-005 — Create directories and packages only when needed

- **Modality** Recommended
- **Rule** Organize `internal/` by architectural layer and create a directory or package only when it takes on a distinct responsibility.
- **Rationale** Empty or speculative packages add navigation cost and invite misplaced code.
- **Failure** Placeholder packages with one forwarding function.
- **Valid** Packages appear when code with that responsibility exists.
- **Exceptions** Repository conventions that pre-create a documented layout.
- **Verification** Inspect new directories in the diff.

## Go Files, Naming, and Placement

#### GO-STRUCT-FILE-001 — Group by responsibility; no catch-all files

- **Modality** Recommended
- **Rule** Group related declarations and behavior into files by domain, feature, or responsibility. Avoid `utils.go`, `helpers.go`, and `common.go`. Keep package construction and wiring in a dedicated file when needed.
- **Rationale** Catch-all files collect unrelated code and become merge and ownership hot spots.
- **Failure** A new `helpers.go` mixing date formatting, price rounding, and HTTP header parsing.
- **Valid** `create_order.go`, `cancel_order.go`, `wire.go`.
- **Exceptions** A repository that already uses such a file by documented convention.
- **Verification** Inspect new file names and contents.

#### GO-STRUCT-FILE-002 — Package and file naming

- **Modality** Recommended
- **Rule** Use short, lowercase package names and descriptive `snake_case.go` file names where that layout is established. Preserve meaningful Go filename suffixes and build constraints when moving declarations.
- **Rationale** Consistent names make ownership and visibility predictable.
- **Failure** Moving operating-system-specific declarations from `watch_linux.go` into generic `watch.go`, accidentally building them on other systems.
- **Valid** Extracting Linux watch registration into `watch_registration_linux.go` with the original build eligibility.
- **Exceptions** Repository conventions; generated code.
- **Verification** Inspect package names, declared build tags and implicit `_GOOS`, `_GOARCH`, or combined filename constraints. Compare build inputs for affected targets with `go list -json` and use the repository's build matrix.

#### GO-STRUCT-FILE-003 — Minimal exports; interfaces in the consumer

- **Modality** Recommended
- **Rule** Export only the API callers outside the package need. Define an interface in the package that consumes the capability. Keep types, constants, and helpers near their owner; use `internal/models/` and `internal/constants/` only for declarations that genuinely belong to several packages.
- **Rationale** Producer-side interfaces and broad exports couple packages and fix implementation details as API.
- **Failure** `repositories` exporting `OrderRepository` interface used only by `usecases`; constants for one package placed in `internal/constants/`.
- **Valid** `usecases` declares `type orderStore interface { ... }` satisfied by the repository.
- **Exceptions** An interface may live in a focused shared contract package when multiple consumers genuinely share the same protocol, or on the producer side when the producer explicitly defines a supported extension contract. Keep unrelated dependencies out of that package.
- **Verification** Inspect new exported identifiers and interface locations.

#### GO-STRUCT-FILE-004 — Declaration placement and initialization

- **Modality** Recommended
- **Rule** Default to package clause, imports, constants and variables, types, constructors, and related methods and functions. Preserve runtime initialization when you move declarations between files. Independent package variables and `init` functions can be sensitive to declaration or file presentation order, even within one package.
- **Rationale** A file split can change registration order when effects are implicit in initializers. Go determines initialization using dependency and declaration order, and the compiler's file presentation affects declaration order.
- **Failure** Splitting two side-effectful `init` functions into files whose order reverses the registration sequence.
- **Valid** Keep ordering-sensitive initialization together or make its ordering explicit in the owning constructor or composition root. Use the repository's import sorter for grouping after a file move.
- **Exceptions** Group tightly related declarations together where the default order would obscure their relationship.
- **Verification** Compare initializers and registration paths before and after. Run targeted tests that observe startup behavior. Use `gofmt -l` for formatting and the repository's configured sorter or import lint for group policy.

#### GO-STRUCT-TEST-001 — Tests live beside the code

- **Modality** Recommended
- **Rule** Keep package tests beside the code as `*_test.go`, such as `create_order_test.go`. Match the package under test for intentional private access or use the external `<package>_test` form to exercise its public API. Keep fixtures with their suite and preserve paths used by existing tests.
- **Rationale** Colocated tests move with the code and reveal untested files.
- **Failure** A separate top-level `tests/` tree for unit tests of `internal/usecases`.
- **Valid** `internal/usecases/create_order_test.go` stays beside the package when its cases split by workflow.
- **Exceptions** Cross-package integration or end-to-end suites.
- **Verification** Inspect test file placement.

## Go Code Size, Generated Code, and Verification

These rules apply the shared size standard to Go files and structural changes within a Go package.

#### GO-STRUCT-SIZE-001 — 512-line file cap

- **Modality** Mandatory (hard limit)
- **Rule** Every new or edited handwritten source or test file is at most 512 physical lines after formatting. Count comments, blank lines, and a final line without a trailing newline. Check the length before extending a large file; split an edited file that exceeds the cap by responsibility.
- **Rationale** Large files concentrate unrelated responsibilities and make review and ownership unreliable.
- **Failure** An edited `orders.go` at 530 lines after formatting.
- **Valid** The workflows split into `create_order.go` and `cancel_order.go` inside `internal/usecases/`.
- **Exceptions** Generated output (GO-STRUCT-GEN-001). Files the change leaves unmodified.
- **Verification** Use the one-file count in the entry point after formatting. Include untracked handwritten source and tests.

#### GO-STRUCT-SIZE-002 — 60-line function inspection threshold

- **Modality** Mandatory inspection above the stated threshold. Length is an advisory signal for the split decision.
- **Rule** Inspect functions and methods over 60 physical lines, from declaration through closing brace, for a distinct calculation, policy, or workflow step that can move to a named function. Keep related behavior together when a split would fragment one responsibility.
- **Rationale** Long functions often hide several responsibilities; forced splits fragment one.
- **Failure** Splitting a cohesive 70-line state machine into arbitrary helpers only to meet the number.
- **Valid** Extracting `calculateRefund` from a 90-line `CancelOrder` that also validates and persists.
- **Exceptions** Confirmed generated output is exempt. A cohesive implementation, including a declarative table or data class where applicable, can stay intact after inspection.
- **Verification** Measure the function and record the inspection outcome.

#### GO-STRUCT-GEN-001 — Regenerate, never hand-edit generated code

- **Modality** Mandatory
- **Rule** Confirm generated output by mapping it to a generator and its inputs. In the example layout its protobuf inputs are in `proto/` and generated Go, gRPC, and gateway code in `pb/`. The Go generated-source marker is a `// Code generated … DO NOT EDIT.` comment before the first non-comment, nonblank text. Change the input or generator configuration and regenerate with the repository's command. Handwritten adapters stay with their owners and follow the file cap.
- **Rationale** Hand edits are lost on the next generation and diverge from the schema.
- **Failure** A manual edit to a `*.pb.go` file.
- **Valid** Edit `proto/orders.proto`, regenerate, inspect the input and regenerated output together.
- **Exceptions** None.
- **Verification** Inspect the Go marker and generation config. Regenerate in an authorized disposable checkout using the repository's pinned inputs and compare with the proposed output. Running `go generate` can execute arbitrary project directives and write files, so establish its effects and authorization before invoking it.

#### GO-STRUCT-SPLIT-001 — Splits preserve behavior and boundaries

- **Modality** Mandatory
- **Rule** Split an oversized file within its layer. Keep rule helpers close to the use case that calls them, and preserve the existing package API and transaction boundaries.
- **Rationale** A structural change that alters API or transaction grouping is a behavior change disguised as refactoring.
- **Failure** Moving one write out of a shared transaction while splitting `orders.go`.
- **Valid** `orders.go` becomes `create_order.go` and `cancel_order.go`, each keeping its transaction scope.
- **Exceptions** None for structure-only changes.
- **Verification** Run `go test -mod=readonly` for the relevant packages if compatible with the repo's configured module mode. Confirm the command and tests are safe for the target. Inspect exports, initialization, build tags, error handling, and transaction calls before and after. `-mod=readonly` protects `go.mod` from automatic edits, and dependency resolution can still write `go.sum`; use an isolated checkout if that is possible.

### Worked split

A large `internal/usecases/orders.go` can become `create_order.go` and `cancel_order.go` in the same package. Keep a shared invariant in an order-owned file if both workflows use it. Preserve the original order of validation, transaction acquisition, writes, and error handling. Check any file-specific build tags and initializer order. Package consumers should keep the same import paths, signatures, error identity, and observable behavior.
