# React Code Structure (fixed skill)

Applies to: new and changed React front-end code in this run — where the code goes: packages, files, layers and size. Skip it when the change has no such code. The repository's own rules come first where they keep correctness, safety and compatibility; record any departure from this skill with its reason. In a review, cite the section a finding rests on; a broken mandatory rule is `blocking`. For the practice it covers, this fixed skill replaces any installed skill of the same kind.

Source: React Code Structure, foundation version 1.0.

## Purpose

Define responsibility, placement, dependency direction, and safe splits for React applications and feature modules.

## Scope

Use during design, implementation, reorganization, or structural inspection. Resolve the repository's actual entry points, framework, import and test conventions before applying a default layout.

## Non-goals

This convention supplies structural criteria. The calling task supplies its execution, scope, and authorization.

## Core principles

Keep app composition and framework entry points with the app. Keep ownership in features and only put feature-independent code in shared modules. Preserve runtime and render-tree boundaries when moving code.

## Mandatory rules

Check the current line count before extending an existing handwritten source or test file. After formatting, count each new or modified handwritten source and test file, including untracked files. The cap is **512 physical lines per file**. Count blank lines, comments, and any final unterminated line. Confirm genuine generated output from its generator or source of truth. Handwritten generators, templates, adapters, and tests follow the cap.

Use the repository's equivalent check or assign `file` to one path and run this per file. Output is the count. Zero exit means at most 512 lines when the read succeeded. Read errors leave the count unverified.

```sh
LC_ALL=C awk 'END { print NR; if (NR > 512) exit 1 }' < "$file"
```

Inspect functions, methods, components, and hooks over **60 physical lines** and classes over **200 physical lines**. Check for a separate UI section, stateful concern, or pure calculation. Record a concrete extraction or why the unit is cohesive enough to keep intact. A structure-only split preserves public entry points, caller-visible behavior, initialization and side-effect order, and any existing transaction boundaries.

## Recommended practices

Colocate files with the feature and keep UI state at its nearest shared owner. Give extracted sections narrow props and events.

## Applicability and exceptions

Use the layout below where the project follows it or lacks an established layout. Follow a documented or consistently established project alternative, including required framework file names and locations. Apply the size rules to files this change adds or edits. An untouched legacy file can be a cleanup opportunity when evaluating the existing layout.

## Example layout

```text
src/
  app/                  # Entry points, routes, layouts, and app-wide providers
  features/
    <feature>/
      components/       # Feature UI
      hooks/            # Feature logic that uses React hooks
      api/              # Feature requests and response mapping
      model/            # Feature types, rules, and state transitions
  shared/
    ui/                 # Reusable UI primitives
    api/                # Shared API client and transport configuration
    lib/                # Reusable technical helpers
```

Create directories as they earn a distinct responsibility. A small feature can keep files directly under `features/<feature>/`.

## Sections

| Reference | Use when |
| --- | --- |
| features-and-dependencies.md | Choosing ownership, placing entry points, or changing import boundaries |
| files-state-and-naming.md | Placing source, tests, declarations or shared code |
| size-generated-and-verification.md | Measuring changes, confirming generated provenance, or splitting code |

## Verification

Inspect the affected import and call paths and compare entry points and behavior with the original. Recount after final formatting and run the repository's relevant type check or build and targeted tests. Use non-mutating check modes when the calling task authorizes inspection only.

## React Features and Dependencies

Map framework route modules and a feature's exposed entry points before following imports. Framework-required routing files can be colocated with the feature while retaining their routing role.

#### REACT-STRUCT-DEP-001 — Acyclic, directional imports

- **Modality** Mandatory
- **Rule** Imports are acyclic. App modules import features and shared code; features import shared code; separate features are composed in the app. When one feature needs another's behavior, it imports only what the owning feature exposes. Shared modules depend only on other shared code and external libraries.
- **Rationale** Feature-to-feature reach-ins and shared→feature imports create cycles and couple features' internals.
- **Failure** `features/cart/components/CartRow.tsx` imports `features/orders/model/internalPricing.ts`; `shared/ui/Button.tsx` imports a feature hook.
- **Valid** `features/orders/index.ts` exports `OrderSummary`; the app composes `CartPage` and `OrderSummary`.
- **Exceptions** A feature can consume a supported entry point of another feature when composition at app level would obscure necessary domain coordination and the dependency is acyclic. Framework layouts may colocate features with routes.
- **Verification** Follow re-exports and aliases to actual definitions and trace dynamic imports used by the route. If the app uses React Server Components, trace transitive imports from any `'use client'` module. Moving an import into that graph can drag server-only code into the client bundle. Use configured boundary linting and exercise the affected route build.

#### REACT-STRUCT-FEAT-001 — Feature rules run without React or the network

- **Modality** Mandatory
- **Rule** Feature API modules and framework adapters own requests and transport mapping. Stateful orchestration can live in a hook or route. Pure domain decisions and state transitions belong to the feature and can run without rendering or network calls.
- **Rationale** Rules embedded in components or fetch code cannot be tested without rendering or mocking the network and are duplicated across screens.
- **Failure** Total calculation inside a `useEffect` in `OrderEditor.tsx`.
- **Valid** `model/calculateOrderTotals.ts` called from the hook or component.
- **Exceptions** Trivial presentation logic local to one component.
- **Verification** Inspect components and hooks for business calculations; unit tests for model functions.

#### REACT-STRUCT-FEAT-002 — App composes; shared stays feature-independent

- **Modality** Mandatory
- **Rule** `app/` owns setup and composes features into routes and layouts, following the framework's data-loading and mutation entry points. `shared/` owns feature-independent code; feature-specific rules and types stay in their feature.
- **Rationale** Feature code in `shared/` hides ownership and grows into a dumping ground.
- **Failure** `shared/lib/orderStatus.ts` containing order lifecycle rules.
- **Valid** `features/orders/model/orderStatus.ts`.
- **Exceptions** None.
- **Verification** Inspect `shared/` additions for feature concepts.

#### REACT-STRUCT-FEAT-003 — Wrappers and hooks must own behavior

- **Modality** Recommended
- **Rule** Keep simple behavior local; extract custom hooks to clarify or reuse logic that needs React; add a wrapper only when it owns behavior such as input mapping or adapting an external API.
- **Rationale** Pass-through wrappers and single-use hooks add indirection.
- **Failure** A one-use `useOrder()` that forwards `useContext(OrderContext)`, has no invariant or public boundary, and compels callers to navigate another file.
- **Valid** `useOrderDraft()` that owns the draft state and submit action.
- **Exceptions** Recognized framework wrappers, protected public entry points, or a hook that owns validation of provider presence or hides a private context as a feature boundary.
- **Verification** Inspect new hooks and wrappers for owned behavior.

## React Files, State, and Naming

#### REACT-STRUCT-STATE-001 — State lives with its nearest owner

- **Modality** Recommended
- **Rule** Keep UI state with the nearest component that owns it; lift it to a common owner when components must coordinate; derive values from props or state when possible; use the router for URL-addressable state and the existing data layer for remote data.
- **Rationale** Misplaced or duplicated state causes inconsistent UI and unnecessary re-renders.
- **Failure** Storing `total` in state alongside `items` and updating both.
- **Valid** `const total = calculateOrderTotals(items)` during render.
- **Exceptions** An editable draft and the server record can be distinct sources with a defined reset and save boundary. A memoized calculation is still derived data. Its cache is an optimization, so correctness must survive recalculation.
- **Verification** Identify each state's owner, creation, reset, and consumer. Exercise an update from the authoritative source, switching records, entering and leaving the route, and a failed save or reload as applicable.

#### REACT-STRUCT-FILE-001 — Colocate by feature

- **Modality** Recommended
- **Rule** Keep related components, types, styles, and tests with the owning feature; create directories as they earn a distinct responsibility; small features may keep files directly under `features/<feature>/`.
- **Rationale** Colocation keeps changes local and ownership visible.
- **Failure** A global `components/` folder holding feature-specific screens.
- **Valid** `features/orders/components/OrderEditor.tsx` with its test beside it.
- **Exceptions** Framework file-based routing conventions.
- **Verification** Inspect new file placement.

#### REACT-STRUCT-FILE-002 — Naming and exports

- **Modality** Recommended
- **Rule** `kebab-case` feature folders; `PascalCase` components and their files (`OrderEditor.tsx`); hooks named `use` + capitalized name (`useOrderDraft.ts`); `camelCase` for other functions, variables, and function modules (`saveOrder.ts`). Export only components, hooks, and types intended for other modules; preserve framework-required exports.
- **Rationale** Names signal kind and ownership; hooks must start with `use` for lint rules to apply.
- **Failure** Naming a hook `orderDraft` and bypassing normal hook identification, or exporting feature internals for convenience.
- **Valid** `hooks/useOrderDraft.ts`.
- **Exceptions** Framework conventions (for example `page.tsx`, `layout.tsx`).
- **Verification** Inspect names and exports.

#### REACT-STRUCT-FILE-003 — Declaration placement, order, imports

- **Modality** Recommended
- **Rule** Keep prop types beside the component and request/response types beside the API adapter; keep feature rules, model types, and domain constants in the feature. Default order: imports, types and constants, the primary component/hook/function, private helpers; keep framework directives (for example `'use client'`) in their required position. Group external, alias, and relative imports; preserve side-effect import order.
- **Rationale** A misplaced directive changes rendering semantics; reordered side-effect imports change behavior.
- **Failure** `'use client'` moved below imports.
- **Valid** Directive first, then grouped imports.
- **Exceptions** None.
- **Verification** Non-mutating lint/format check; inspect directives.

#### REACT-STRUCT-TEST-001 — Test placement

- **Modality** Recommended
- **Rule** Colocate tests with their feature or shared module, named after the subject (`OrderEditor.test.tsx`, `useOrderDraft.test.ts`); group cases by user-visible behavior; keep cross-feature flows in integration or end-to-end suites.
- **Rationale** Behavior-grouped tests survive refactoring of internals.
- **Failure** Tests grouped by implementation function names.
- **Valid** `describe('submitting an order', ...)`.
- **Exceptions** Runner constraints.
- **Verification** Inspect test placement and grouping.

### Source documentation

React's component and state guides explain how to identify shared state, derive values, and extract reusable hook behavior. [Thinking in React](https://react.dev/learn/thinking-in-react) · [Choosing the State Structure](https://react.dev/learn/choosing-the-state-structure) · [Reusing Logic with Custom Hooks](https://react.dev/learn/reusing-logic-with-custom-hooks)

## React Code Size, Generated Code, and Verification

The size limits are identical to the shared code-size standard.

#### REACT-STRUCT-SIZE-001 — 512-line file cap

- **Modality** Mandatory (hard limit)
- **Rule** Every new or edited handwritten source or test file is at most 512 physical lines after formatting, counting comments, blank lines, and a final line without a trailing newline. Split an edited file over the cap by responsibility.
- **Rationale** Oversized components mix UI sections, state, data access, and rules.
- **Failure** An edited `OrderEditor.tsx` at 640 lines.
- **Valid** Split into section components, a draft hook, an API module, and a model function per the split procedure above.
- **Exceptions** Generated output; files the change leaves unmodified.
- **Verification** Use the one-file count in the entry point after formatting. Include untracked handwritten source and tests.

#### REACT-STRUCT-SIZE-002 — 60-line function/component/hook and 200-line class thresholds

- **Modality** Mandatory inspection above the stated threshold. Length is an advisory signal for the split decision.
- **Rule** Inspect functions, methods, components, and hooks over 60 physical lines and classes over 200 for a separate UI section, stateful concern, or pure calculation to extract; keep related behavior together when a split would fragment one responsibility.
- **Rationale** Size signals mixed concerns; it does not prove them.
- **Failure** Splitting a cohesive form into components that pass a dozen props back and forth.
- **Valid** Extracting `OrderLineItems` with a narrow props and events interface.
- **Exceptions** Confirmed generated output is exempt. A cohesive implementation, including a declarative table or data class where applicable, can stay intact after inspection.
- **Verification** Measure and record the inspection outcome.

#### REACT-STRUCT-GEN-001 — Regenerate generated clients and types

- **Modality** Mandatory
- **Rule** Identify generated API clients and schema types by directory or suffix; change the schema or generator input and regenerate; keep handwritten adapters and feature mapping with the owning API module. Generated output is exempt from the file cap; generator code and adapters are not.
- **Rationale** Hand edits are overwritten and diverge from the API.
- **Failure** Editing a generated GraphQL types file.
- **Valid** Update the schema or query, regenerate, inspect the input and regenerated output together.
- **Exceptions** None.
- **Verification** Regenerate to a temporary location and compare.

#### REACT-STRUCT-SPLIT-001 — Splits preserve user-visible behavior

- **Modality** Mandatory
- **Rule** Keep framework-required exports, route parameters, and page composition in route files or documented framework entry points. A structure-only split preserves route paths, layouts, public props, field values, validation messages, and loading, pending, and error states, including during submission. A component's type, key, and position among siblings affect its state identity. A module's position in the client dependency graph affects where its code can run.
- **Rationale** Moving state across components can reset inputs or drop error states.
- **Failure** Extracting a new nested component definition inside a parent render, causing the text input to remount on rerenders. Another failure is moving server-only code behind a client boundary through a new import.
- **Valid** Shared draft stays in the same owner via `useOrderDraft`; top-level sections receive props and events. Preserve any intentional key-driven reset and put framework directives before imports where required.
- **Exceptions** None for structure-only changes.
- **Verification** Run the available type check, affected route builds, and targeted component or flow tests. Exercise field data across rerenders, the intended reset when changing record, and pending and failure states. For inspection-only work, inspect script effects first. Framework builds can rewrite build output, and TypeScript incremental checks can write metadata even without JavaScript emission. Use isolation where required.

### Worked split

1. **Routes and pages.** Keep the framework-required exports, route parameters, and page composition in the route file. Move feature-specific UI, data mapping, and rules into the owning feature. Preserve route paths, layouts, and loading and error behavior.
2. **Components.** Extract a named section that can be described through its props and events, such as line items, a delivery form, or an order summary. Keep state shared by those sections in their nearest common owner. This lets the parent compose the screen and keeps the child components focused on their own interactions.
3. **Hooks and data.** Extract a feature hook for a coherent React concern, such as managing an edit draft or subscribing to an external store. Give it a narrow return value shaped around its callers. Keep request and response mapping in the feature API module. Move pure calculations, validation, and reducer transitions into feature model files that can be tested without rendering.
4. **Tests.** Split large suites by user-visible flow, such as editing line items and submitting an order. Keep each suite's setup local and share only fixture data or setup that multiple suites use.

For example, an oversized `OrderEditor.tsx` that owns item editing, delivery options, submission, and totals can become the following files within `features/orders/`.

```text
components/OrderEditor.tsx      # Compose sections and connect their events
components/OrderLineItems.tsx   # Render and edit the order's line items
components/DeliveryOptions.tsx  # Render inputs and feedback for delivery
hooks/useOrderDraft.ts          # Own the shared draft and submit action
api/saveOrder.ts                # Map and send the save request
model/calculateOrderTotals.ts   # Compute totals from the draft
```

Keep `OrderEditor`'s public props stable when the change only reorganizes the feature. Preserve field values, validation messages, and the pending and error states during submission. Give each extracted file a name that describes its responsibility.
