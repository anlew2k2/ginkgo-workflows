# React Code Convention (fixed skill)

Applies to: new and changed React front-end code in this run — how the code is written. Skip it when the change has no such code. The repository's own rules come first where they keep correctness, safety and compatibility; record any departure from this skill with its reason. In a review, cite the section a finding rests on; a broken mandatory rule is `blocking`. For the practice it covers, this fixed skill replaces any installed skill of the same kind.

Source: React Code Convention, foundation version 1.0.

## Purpose

Define React-level conventions so that new and modified components and hooks render correctly, synchronize with external systems safely, stay accessible, and are tested through user-visible behavior.

## Scope

Handwritten React code in JavaScript or TypeScript: components and props, hooks, state and effects, rendering, keys and memoization, accessibility, client-side data fetching and error handling, and component and hook tests.

## Non-goals

Use this foundation independently for React behavior. It covers component identity, rendering, effects, interactive semantics and testing. Feature placement, package layout, server-runtime language conventions and review execution are separate concerns.

## Core principles

- Rendering is a pure function of props, state, and context.
- Effects synchronize with external systems; they are not a general event or data-flow mechanism.
- Derive what can be derived; store only the minimal source state.
- Every interactive element is usable with a keyboard and assistive technology.
- Tests describe what users see and do.

## Mandatory rules

- `REACT-HOOK-001` — Call hooks in a stable order. The React 19 `use` resource API follows its documented exception.
- `REACT-HOOK-002` — Effect, memo, and callback dependency arrays list every reactive value they use.
- `REACT-COMP-001` — Components are pure during render: no side effects, no mutation of props, state, or external variables.
- `REACT-STATE-002` — State is never mutated in place.
- `REACT-EFFECT-001` — Effects that subscribe, start timers, or open connections return a cleanup.
- `REACT-RENDER-001` — List items have stable, unique keys derived from data identity.
- `REACT-DATA-001` — Only the current fetch or mutation may commit its result for the relevant identity.
- `REACT-A11Y-001` — Interactive behavior uses semantic elements or equivalent roles, names, and keyboard support.
- `REACT-A11Y-002` — Form controls have accessible labels.

## Recommended practices

- Derive values during render instead of syncing state with effects (`REACT-STATE-001`).
- Memoize only with measured evidence or a referential-identity requirement (`REACT-RENDER-002`).
- Wrap independently failing regions in error boundaries and render explicit loading, empty, and error states (`REACT-DATA-002`, `REACT-DATA-003`).
- Query tests by role and accessible name (`REACT-TEST-001`).

## Applicability and exceptions

Apply to new and modified handwritten React code. Check the installed React, renderer, framework and lint versions. Adopt framework data APIs and repository test conventions where they protect the same behavior. Treat a linter suppression as an exception only if its rationale proves the omitted dependency cannot go stale. A state setter or local stable ref can already be recognized by the rules. Generated code is exempt from handwritten style conventions.

## Sections

| File | Subjects | Load when |
| --- | --- | --- |
| components-and-props.md | Purity, props contracts, composition, controlled inputs | Writing or changing components |
| hooks.md | Rules of hooks, dependency arrays, custom hooks | Any hook usage |
| state-and-effects.md | Minimal and derived state, immutability, effect purpose and cleanup | Adding state or effects |
| rendering-and-performance.md | Keys, memoization, expensive renders, list virtualization | Lists, performance changes |
| accessibility.md | Semantics, labels, keyboard, focus, live regions | Interactive UI |
| data-fetching-and-errors.md | Fetch races, abort, error boundaries, loading and error states | Data loading and mutations |
| testing.md | Testing Library queries, user events, async UI, mocks | Writing or changing tests |

## Verification

Run the existing type check, hook lint and targeted component and hook tests. Use development Strict Mode and explicit update and unmount tests to expose impure rendering and missing cleanup. Verify keyboard, focus and announcements in an actual browser when applicable. Avoid write flags, inspect wrappers and caches, and distinguish executed checks from unavailable checks. See testing.

## Components and Props

#### REACT-COMP-001 — Pure render

- **Modality** Mandatory
- **Applicability** Function components, render-phase helpers and render input ownership.
- **Rule** Rendering computes JSX from props, state, and context only. Do not mutate props, state, or variables defined outside the component during render; do not perform side effects (requests, subscriptions, logging that matters, DOM writes) during render.
- **Rationale** React can restart or discard rendering, so side effects there can run without any committed UI. Development Strict Mode deliberately repeats selected pure functions to reveal impurities.
- **Failure** `items.sort(byDate)` on a prop array during render; `analytics.track()` in the component body.
- **Valid** `const sorted = [...items].sort(byDate)` or `items.toSorted(byDate)`; tracking in an event handler or effect.
- **Exceptions** Local temporary mutation, such as sorting an array created in the current render, is safe if it does not escape. Predictable, pure lazy initialization of a component-owned ref is allowed. Creating a subscription during that initialization is still impure.
- **Verification** Strict Mode tests; inspect component bodies for mutation and side effects.

#### REACT-COMP-002 — Narrow, explicit props

- **Modality** Recommended
- **Applicability** New or changed component prop contracts.
- **Rule** Props describe what the component needs (data and events), not the parent's internal state shape. Type props explicitly; avoid passing whole objects when a few fields suffice, and avoid boolean-flag props that switch between unrelated behaviors.
- **Rationale** Wide props couple components to unrelated changes and complicate memoization and testing.
- **Failure** `<OrderRow order={order} store={store} mode="edit" readonly />`.
- **Valid** `<OrderRow total={order.total} status={order.status} onCancel={cancel} />`.
- **Exceptions** Compound components that intentionally share a context.
- **Verification** Inspect new prop types.

#### REACT-COMP-003 — Do not define components inside components

- **Modality** Mandatory
- **Applicability** JSX element types defined by the component's own render.
- **Rule** Define components at module level, not inside another component's body.
- **Rationale** A nested definition is a new component type on every render, so React unmounts and remounts it, losing state and focus.
- **Failure** `function List() { function Row() {...} return items.map(i => <Row .../>) }`.
- **Valid** `Row` declared at module level and receiving props.
- **Exceptions** None.
- **Verification** Inspect component bodies for nested component declarations.

#### REACT-COMP-004 — Controlled or uncontrolled, never both

- **Modality** Mandatory
- **Applicability** Inputs, selects and textareas managed by React props.
- **Rule** Keep each control in a single mode for its mounted lifetime. A controlled text control uses a string `value`. A checkbox or radio uses boolean `checked`. Editable controlled inputs synchronously update the backing value in `onChange`. An uncontrolled input can use `defaultValue` or `defaultChecked` without a ref unless imperative access is required.
- **Rationale** Switching between modes produces React warnings and lost input.
- **Failure** `<input value={draft.name} />` where `draft.name` starts `undefined`.
- **Valid** `<input value={draft.name ?? ''} onChange={...} />`.
- **Exceptions** An intentionally read-only controlled input marks that intent with `readOnly`. File selection is read through the input/files API rather than with an arbitrary programmatic value.
- **Verification** Type into the initially empty control, rerender with new props, and check visible state and warnings.

## Hooks

#### REACT-HOOK-001 — Rules of hooks

- **Modality** Mandatory
- **Applicability** Hooks invoked by components or other hooks and React's resource API where supported.
- **Rule** Call hooks only at the top level of function components and custom hooks: never inside conditions, loops, nested functions, `try` blocks, or after an early return.
- **Rationale** React identifies hook state by call order; a conditional call shifts state between hooks.
- **Failure** `if (!user) return null; const [x, setX] = useState()`.
- **Valid** All hooks first, then the conditional return.
- **Exceptions** `use(resource)` in React 19 can be called in loops or conditions inside a component or hook, but not in `try/catch`. This exception applies only to the React resource API. A conditional `useContext` or `useState` still violates hook ordering.
- **Verification** ESLint `react-hooks/rules-of-hooks` as an error.

#### REACT-HOOK-002 — Complete dependency arrays

- **Modality** Mandatory
- **Applicability** Hooks with dependency arrays, including configured custom effect hooks.
- **Rule** `useEffect`, `useLayoutEffect`, `useMemo`, and `useCallback` list the reactive values they read, including local functions and objects created during render. A dependency array compares entries with Object.is. Omitting a changing value captures an outdated closure. Depending on a new object on every render can cause avoidable reinstalls. Fix an unwanted re-run by changing the code (move the value inside the effect, use a functional state update, extract non-reactive logic), not by omitting dependencies.
- **Rationale** Missing dependencies read stale values; the defect appears only on later renders.
- **Failure** `useEffect(() => { fetchOrders(filter) }, [])` while `filter` changes.
- **Valid** `useEffect(() => { ... }, [filter])`.
- **Exceptions** React-provided stable setters and the local ref object from `useRef` can be omitted when identity is guaranteed. A ref passed as a prop can change. Mutable `ref.current` does not make its changes reactive. Where supported, an Effect Event reads latest render values for non-reactive effect logic. Keep it in its intended effect call site and do not use it to hide dependencies that should resynchronize.
- **Verification** ESLint `react-hooks/exhaustive-deps`; inspect any suppression.

#### REACT-HOOK-003 — Custom hooks share logic, not state

- **Modality** Recommended
- **Applicability** Stateful logic extracted to reusable hooks.
- **Rule** Name custom hooks `use…`; a custom hook encapsulates a coherent stateful concern and returns a narrow interface. Each call has independent state; share state through context or a store, not by calling the same hook in two components.
- **Rationale** Misunderstanding hook state sharing produces duplicated requests and divergent state.
- **Failure** Two components each calling `useCart()` expecting the same in-memory cart without a shared store.
- **Valid** `useCart()` reads from a `CartContext` provider.
- **Exceptions** None.
- **Verification** Inspect hook usage and return shapes.

#### REACT-HOOK-004 — Refs are not render inputs

- **Modality** Mandatory
- **Applicability** Refs accessed while a component or hook executes its render logic.
- **Rule** Do not read or write `ref.current` during render (except lazy initialization); use state for values that affect output.
- **Rationale** Ref changes do not trigger re-render, so output becomes stale.
- **Failure** Rendering `{countRef.current}`.
- **Valid** `const [count, setCount] = useState(0)`.
- **Exceptions** Predictable initialization `if (ref.current === null) ref.current = create()` when `create` is pure and the value is constant for that instance.
- **Verification** Inspect render bodies for `.current` access.

## State and Effects

#### REACT-STATE-001 — Store minimal state; derive the rest

- **Modality** Recommended
- **Applicability** State that duplicates props or other state.
- **Rule** Keep only source state. Compute derived values during render. Do not copy props into state unless the component intentionally owns an editable draft seeded from them (with a deliberate policy for when it should reset).
- **Rationale** Duplicated state drifts out of sync and needs effects to repair it.
- **Failure** `const [fullName, setFullName] = useState('')` synced from `first` and `last` in an effect.
- **Valid** `const fullName = `${first} ${last}``.
- **Exceptions** Expensive derivations memoized with evidence.
- **Verification** Inspect state that mirrors other state or props.

#### REACT-STATE-002 — Immutable updates

- **Modality** Mandatory
- **Applicability** Updates to user-visible React-managed state.
- **Rule** Update state by creating new objects or arrays; never mutate state in place. Use functional updates when the next state depends on the previous one.
- **Rationale** Reusing a reference can let React skip work using Object.is. Mutation can also corrupt data seen by earlier renders and memoized children. Copy every changed level or use a supported immutable draft.
- **Failure** `items.push(item); setItems(items)`.
- **Valid** `setItems(prev => [...prev, item])`.
- **Exceptions** Libraries that provide immutable drafts (Immer).
- **Verification** Inspect setters and mutations of state values.

#### REACT-EFFECT-001 — Effects synchronize and clean up

- **Modality** Mandatory
- **Applicability** Effects creating external subscriptions, handles or ongoing work.
- **Rule** Use effects only to synchronize with external systems (subscriptions, timers, DOM APIs, network). Every effect that subscribes, starts timers, or opens connections returns cleanup for the exact resources that setup acquired. React cleans up the previous effect before replacing it after a committed dependency change and on unmount.
- **Rationale** Missing cleanup leaks subscriptions and timers or lets a superseded instance apply an update. Development Strict Mode at the root can run an extra setup-cleanup-setup cycle. Scoped Strict Mode does not necessarily replay initial effects.
- **Failure** `useEffect(() => { window.addEventListener('resize', onResize) }, [])`.
- **Valid** Return `() => window.removeEventListener('resize', onResize)`.
- **Exceptions** None.
- **Verification** Test old and new dependencies and unmount. Count simultaneously active subscriptions rather than assuming exact setup call counts in all modes.

#### REACT-EFFECT-002 — No effects for event logic or derivation

- **Modality** Recommended
- **Applicability** Effects triggered by data derivation, identity resets or user events.
- **Rule** Handle user-caused actions in event handlers, not in effects that watch state. Compute derived values during render. Use a key for an intentional whole-subtree reset, or a targeted state model when other subtree state, focus or input should survive.
- **Rationale** Effect chains cause extra renders, ordering bugs, and duplicate actions (for example sending a request twice).
- **Failure** `useEffect(() => { if (submitted) post(form) }, [submitted])`.
- **Valid** `onSubmit={() => post(form)}`.
- **Exceptions** Actions that must happen because the component was displayed (for example analytics impression).
- **Verification** Inspect effects whose dependencies are state set by handlers.

#### REACT-STATE-003 — Consistent external store snapshots

- **Modality** Mandatory
- **Rule** When React renders against a mutable external store, subscribe through a React-compatible adapter such as `useSyncExternalStore`. Cache snapshots by actual state version, publish subscription updates, and provide a consistent initial server snapshot where SSR applies.
- **Applicability** Shared mutable objects outside React that directly drive rendered output.
- **Rationale** An in-place mutable snapshot can hide a change. An always-new object can trigger repeated rendering. A manual subscription can miss updates between render and subscription.
- **Failure** Read the store once in a state initializer, subscribe later in an effect, and return the same mutated object from the listener.
- **Valid** Use a store adapter with stable subscription identity and an immutable or cached snapshot that changes only when the store changes.
- **Exceptions** React-owned state and established library adapters need no additional subscription. A purely imperative, non-rendering integration may use a ref and lifecycle cleanup.
- **Verification** Update the store during rerender and across mounts. Confirm consumers observe a consistent snapshot and unmount removes the listener. Exercise hydration if supported.

## Rendering and Performance

#### REACT-RENDER-001 — Stable, unique keys

- **Modality** Mandatory
- **Applicability** Children reconciled as a list or individually keyed subtree.
- **Rule** Keys for list items come from data identity (IDs) and are unique among siblings. Do not use array indexes for lists that can reorder, insert, or delete, and never generate keys during render (`Math.random()`, `crypto.randomUUID()`).
- **Rationale** Unstable keys remount items and attach state, focus, and input values to the wrong rows.
- **Failure** `items.map((item, i) => <Row key={i} .../>)` in a sortable list.
- **Valid** `key={item.id}`.
- **Exceptions** Static lists that never change order may use indexes.
- **Verification** Inspect `map` returning JSX; React key warnings in tests.

#### REACT-RENDER-002 — Memoize with evidence

- **Modality** Recommended
- **Applicability** Component or dependency memoization added to control repeated work.
- **Rule** Use `memo`, `useMemo`, and `useCallback` when profiling shows a costly render or computation, or when a stable reference measurably avoids work such as a child render or resubscription. If correctness requires persistent identity, use state, a ref, or an owned resource rather than relying on a disposable memo cache. Do not add them by default.
- **Rationale** Memoization has a cost and makes dependencies harder to keep correct; unneeded memoization adds complexity without benefit.
- **Failure** Wrapping every handler in `useCallback` with no memoized consumer.
- **Valid** `useMemo` around a measured expensive filter of 10k rows.
- **Exceptions** Projects using the React Compiler, which memoizes automatically; follow its guidance.
- **Verification** React DevTools Profiler or measured timings attached to the change.

#### REACT-RENDER-003 — Bound rendered collections

- **Modality** Recommended
- **Applicability** Lists with workload-driven length or measurable rendering cost.
- **Rule** Paginate or virtualize lists whose size is unbounded or large enough to cause measurable render cost.
- **Rationale** Rendering thousands of DOM nodes blocks the main thread.
- **Failure** Rendering all 20k audit rows at once.
- **Valid** Windowed list or server pagination.
- **Exceptions** Small bounded lists.
- **Verification** Inspect list sources for bounds; profile with realistic data.

#### REACT-RENDER-004 — Context values are stable

- **Modality** Recommended
- **Applicability** Context providers feeding multiple or frequently updated consumers.
- **Rule** Avoid creating new context value objects on every render when consumers are many; split contexts by update frequency.
- **Rationale** React compares provider values with Object.is and updates subscribed consumers on value changes even when a consumer is memoized. Splitting state and dispatch contexts helps only where subscribers use different slices.
- **Failure** `<Ctx.Provider value={ { user, setUser } }>` in a frequently rendering root with many consumers.
- **Valid** Memoized value or separate state and dispatch contexts.
- **Exceptions** Few consumers; measured negligible cost.
- **Verification** Profiler; inspect providers.

#### REACT-RENDER-005 — Deterministic hydration

- **Modality** Mandatory
- **Rule** The initial client render of hydrated markup matches the server output. Move browser-only values to a supported post-hydration path, or serialize a consistent initial value.
- **Applicability** Server-rendered HTML hydrated by React, including framework-managed hydration.
- **Rationale** React expects the same initial output. A mismatch can trigger recovery, and React does not guarantee it will patch all differing attributes.
- **Failure** Rendering `Date.now()`, different implicit locale output, or `window.matchMedia` directly in the initial render.
- **Valid** Pass deterministic server-provided input to the first render and read browser preferences after hydration when necessary. For an external store, use a matching server snapshot.
- **Exceptions** A narrow `suppressHydrationWarning` can document an unavoidable one-level difference. It is an escape hatch, not a repair. A client-only subtree can use the framework's client-only rendering facility.
- **Verification** Build and load the production SSR path with differing server/client environment settings. Observe hydration warnings and test the first interaction.

## Accessibility

#### REACT-A11Y-001 — Semantic, keyboard-operable interaction

- **Modality** Mandatory
- **Applicability** Interactive elements exposed to user input.
- **Rule** Use native elements for interaction (`button`, `a href`, `input`, `select`). If a custom element is unavoidable, give it the correct `role`, an accessible name, `tabIndex={0}`, and equivalent keyboard, focus and disabled behavior. For composite widgets, follow the relevant roving-tabindex or active-descendant pattern. Making every child a tab stop can break it.
- **Rationale** Clickable `div`s are invisible to keyboard and screen-reader users.
- **Failure** `<div onClick={remove}>Remove</div>`.
- **Valid** `<button type="button" onClick={remove}>Remove</button>`.
- **Exceptions** None.
- **Verification** `jsx-a11y` lint; keyboard-only manual check; `getByRole` queries in tests.

#### REACT-A11Y-002 — Labeled form controls

- **Modality** Mandatory
- **Applicability** Controls that are exposed to users or assistive technology.
- **Rule** Every user-facing form control has an accessible label (`<label htmlFor>`, wrapping label, or `aria-label`/`aria-labelledby`). Placeholders are not labels. Validation errors are associated with the control (`aria-describedby`, `aria-invalid`).
- **Rationale** Unlabeled controls cannot be identified by assistive technology.
- **Failure** `<input placeholder="Email" />` alone.
- **Valid** `<label htmlFor="email">Email</label><input id="email" />` with `useId` for IDs.
- **Exceptions** Hidden inputs are not interactive and do not need an accessible label.
- **Verification** `getByLabelText` in tests; axe checks.

#### REACT-A11Y-003 — Images and icons have appropriate text

- **Modality** Mandatory
- **Applicability** Images, icons and interactive controls that use icons for labels.
- **Rule** Informative images have meaningful `alt`; decorative images use `alt=""`; icon-only buttons have an accessible name.
- **Rationale** Missing text hides information or announces file names.
- **Failure** `<button><TrashIcon /></button>`.
- **Valid** `<button aria-label="Delete order"><TrashIcon aria-hidden /></button>`.
- **Exceptions** None.
- **Verification** axe checks; inspect icon buttons.

#### REACT-A11Y-004 — Focus management for dynamic UI

- **Modality** Recommended
- **Applicability** Modal dialogs, navigation and dynamic status updates.
- **Rule** Dialogs move focus inside on open, trap it while open, and restore it on close; route or major content changes move focus or announce the change; asynchronous status messages use a live region.
- **Rationale** Without focus management, keyboard users lose their place.
- **Failure** A modal that opens without moving focus.
- **Valid** A native `<dialog>` opened with `showModal()` or a tested dialog component. Provide a name, choose suitable initial focus, support the expected Escape behavior, and restore focus to the invoker or a logical successor if it was removed.
- **Exceptions** None.
- **Verification** In a real browser open by keyboard, traverse the dialog in both directions, close it and verify return focus. Use automated accessibility checks as a supplement.

## Data Fetching and Errors

#### REACT-DATA-001 — Ignore or abort stale responses

- **Modality** Mandatory
- **Applicability** Async reads whose displayed identity can change before settlement.
- **Rule** Guard all result commits, including success, error and pending-state cleanup, against obsolete query identity. Abort owned transport when supported. Cancellation may not stop downstream parsing, cached responses or adapters that ignore the signal. Prefer a keyed framework loader or cache when it actually preserves identity and handles stale settlements.
- **Rationale** Responses can arrive out of order; without cleanup, a slow response for the previous ID replaces the current one.
- **Failure** `useEffect(() => { fetchOrder(id).then(setOrder) }, [id])`.
- **Valid** Use the guarded setup and cleanup below, or a data layer with equivalent behavior.
- **Exceptions** None.
- **Verification** Resolve the newer query first, then resolve and reject older requests separately. Check unmount, pending-state ownership and error handling.

#### REACT-DATA-002 — Explicit loading, empty, and error states

- **Modality** Recommended
- **Applicability** Data-dependent screens and widgets with incomplete or failed reads.
- **Rule** Components that load data render distinct loading, empty, error, and success states; errors show a recoverable message and do not render stale data as current.
- **Rationale** Missing states show blank screens or misleading content.
- **Failure** Rendering an empty table while the request failed.
- **Valid** `status === 'error' ? <ErrorMessage retry={refetch}/> : ...`.
- **Exceptions** None.
- **Verification** Tests for each state.

#### REACT-DATA-003 — Error boundaries around independently failing regions

- **Modality** Recommended
- **Applicability** Regions that can render independently after a descendant fails.
- **Rule** Wrap regions whose render errors should not take down the whole page in error boundaries with a fallback. Test the fallback and recovery path. A client error boundary does not generally catch handler errors, arbitrary asynchronous callbacks, server rendering failures, or errors in the boundary itself. Framework boundaries, rejected resources read with React 19 `use`, and supported `useTransition` action errors have their own contracts.
- **Rationale** An unhandled render error can remove the affected UI. A local fallback preserves independent regions.
- **Failure** One malformed widget blanks the dashboard.
- **Valid** `<ErrorBoundary fallback={<WidgetError/>}><Widget/></ErrorBoundary>`.
- **Exceptions** None.
- **Verification** Test a throwing child renders the fallback.

#### REACT-DATA-004 — Mutations prevent duplicate submission

- **Modality** Mandatory
- **Applicability** Concurrent or repeatable actions, including optimistic updates.
- **Rule** If repeated triggering can duplicate effects, protect the UI path while a mutation is pending and surface its result. For overlapping optimistic operations, reconcile by operation identity so an older failure cannot undo a newer success.
- **Rationale** Double clicks create duplicate orders; unrolled optimistic state shows data the server rejected.
- **Failure** A pay button that stays enabled while the request is in flight.
- **Valid** A pending UI state plus an immediate in-flight guard for multiple activation paths. On failure, revert only that operation's optimistic change or revalidate authoritative state. A button disabled after render is not a server-side deduplication guarantee.
- **Exceptions** Independent or intentionally repeatable idempotent mutations may allow overlap if outcomes and pending progress remain distinguishable. Uncertain write outcomes may require reconciliation before rolling back as though the server rejected the operation.
- **Verification** Test double activation and failure rollback.

### Worked fetch example

This client effect assumes `loadOrder` and reporting are stable module helpers. It records identity on each displayed value, including errors. An adapter that ignores the abort signal still cannot commit after cleanup.

```jsx
useEffect(() => {
  const controller = new AbortController();
  let active = true;
  setResult({ id, status: 'loading' });
  async function load() {
    try {
      const order = await loadOrder(id, { signal: controller.signal });
      if (active) setResult({ id, status: 'ready', order });
    } catch (error) {
      if (active) setResult({ id, status: 'error', error });
    }
  }
  void load();
  return () => {
    active = false;
    controller.abort();
  };
}, [id]);

const displayed = result?.id === id ? result : { id, status: 'loading' };
```

For two requests with the same ID (refresh, reconnect or retry), track a request generation as well. Match the result to the displayed identity immediately after input changes. An application may intentionally display previous data while loading when it makes that state clear.

## Testing React Code

#### REACT-TEST-001 — Query like a user

- **Modality** Recommended
- **Applicability** Tests querying rendered UI.
- **Rule** Use Testing Library queries in priority order: `getByRole` with accessible name, `getByLabelText`, `getByText`; use `getByTestId` only when no accessible query exists.
- **Rationale** Role and label queries test what users perceive and double as accessibility checks; test IDs couple tests to markup.
- **Failure** `container.querySelector('.btn-primary')`.
- **Valid** `screen.getByRole('button', { name: /place order/i })`.
- **Exceptions** Non-semantic canvases or third-party widgets.
- **Verification** Inspect queries in new tests.

#### REACT-TEST-002 — Simulate real interactions and await async UI

- **Modality** Mandatory
- **Applicability** Tests that drive user interaction and asynchronous UI changes.
- **Rule** Use the repository's user-level interaction API, such as `@testing-library/user-event` or real browser automation, and await interactions that return promises. Wait for asynchronous UI with `findBy*` or `waitFor` on an observable outcome, never fixed sleeps.
- **Rationale** `fireEvent` skips realistic event sequences; sleeps are slow and flaky; un-awaited updates cause `act` warnings and false passes.
- **Failure** `fireEvent.click(button); expect(screen.getByText('Saved'))` for an async save.
- **Valid** `await user.click(button); expect(await screen.findByText('Saved')).toBeInTheDocument()`.
- **Exceptions** A deliberate low-level event test may dispatch the event directly when the high-level tool does not implement that interaction.
- **Verification** Inspect async assertions and warnings. For fetches and external effects, use a controlled deferred promise or test server and force the old operation to finish last.

#### REACT-TEST-003 — Test behavior, not implementation

- **Modality** Recommended
- **Applicability** Tests of component and hook behavior.
- **Rule** Assert rendered output and effects visible to users or callers (text, roles, calls to injected callbacks, network requests via a mock server), not internal state, hook call counts, or component instances.
- **Rationale** Implementation-coupled tests break on refactoring and miss user-visible regressions.
- **Failure** Asserting `useState` was called with a value.
- **Valid** Asserting the order total shown after editing a line.
- **Exceptions** Unit tests of pure model functions and custom hooks via `renderHook`.
- **Verification** Inspect assertions.

#### REACT-TEST-004 — Mock the network boundary, not modules

- **Modality** Recommended
- **Applicability** UI tests of data reads, mutations and API failures.
- **Rule** Stub HTTP at the network layer (for example Mock Service Worker) or inject the API client; avoid mocking the component's own modules.
- **Rationale** Network-level stubs exercise request mapping and error handling.
- **Failure** `jest.mock('../api/saveOrder')` returning a resolved value for every test.
- **Valid** A mock server handler returning 500 to test the error state.
- **Exceptions** Browser APIs not available in the test environment.
- **Verification** Inspect mocks.

#### REACT-TEST-005 — Verify at the renderer that owns the behavior

- **Modality** Mandatory
- **Rule** Match the verification environment to the UI claim. Exercise component semantics with the repository runner. Verify browser behaviors such as layout, focus trapping and hydration through the browser and framework where those are material.
- **Applicability** Component and hook changes, especially interactive UI, data races, browser APIs and SSR.
- **Rationale** A source check or simulated DOM does not implement the full browser layout, accessibility or production rendering environment.
- **Failure** Claiming browser keyboard navigation passed using only lint, or claiming hydration succeeded from a component-only snapshot.
- **Valid** Use role, label and observable result assertions in component tests, then verify real focus, key order or server/client handoff in an available browser.
- **Exceptions** When a required renderer or tool is absent, record the limitation explicitly and preserve the target. A static result can still substantiate source-level findings.
- **Verification** Record exact test environment, commands and outcomes. Check lint, type-check and test scripts for writes or fixture refreshes before running against a read-only target.
