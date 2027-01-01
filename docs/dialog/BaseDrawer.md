# `BaseDrawer`

Import from `@omer-x/tailwind-ui-kit/dialog`. See the [README](../../README.md) for setup, theming and the other components.

A Base UI [`Drawer`](https://base-ui.com/react/components/drawer): a panel that slides in from an edge of the screen and is swiped away. `Popup` brings its portal, backdrop and viewport, so a simple bottom sheet needs no more than this:

```tsx
import { BaseDrawer } from "@omer-x/tailwind-ui-kit/dialog";

<BaseDrawer.Root>
  <BaseDrawer.Trigger render={<Button />}>Open</BaseDrawer.Trigger>
  <BaseDrawer.Popup className="rounded-t-xl bg-white p-6">
    <BaseDrawer.Title>Notifications</BaseDrawer.Title>
    <BaseDrawer.Description>You are all caught up.</BaseDrawer.Description>
    <BaseDrawer.Close render={<Button />}>Close</BaseDrawer.Close>
  </BaseDrawer.Popup>
</BaseDrawer.Root>
```

The parts are reached with dot notation (`BaseDrawer.Popup`), which works in server components too. Function props (render functions, handlers such as `onValueChange`) can only be passed from a client component, e.g. your app's themed wrapper.

| Part | Renders | Description |
|------|---------|-------------|
| `BaseDrawer.Root` | nothing | Groups the parts and holds the open state |
| `BaseDrawer.Trigger` | `<button>` | Opens the drawer. `data-popup-open` while its drawer is open |
| `BaseDrawer.SwipeArea` | `<div>` | An invisible strip (40px, `fixed`) on the drawer's edge of the screen. Swiping from it opens the drawer. Optional |
| `BaseDrawer.Popup` | `<div>` | The panel, portaled with a backdrop and a viewport. Sits against the edge of `swipeDirection`, slides in from it and follows swipes. Scrolls when its content is taller than the screen |
| `BaseDrawer.Content` | `<div>` | Wraps the contents: mouse drags that start inside it select text instead of swiping. Optional |
| `BaseDrawer.Title` | `<h2>` | The heading that names the drawer (same as `BaseDialog.Title`) |
| `BaseDrawer.Description` | `<p>` | Describes the drawer to assistive technology |
| `BaseDrawer.Close` | `<button>` | Closes the drawer |
| `BaseDrawer.Provider` | nothing | Same as [`DrawerProvider`](../providers/DrawerProvider.md). Needed by `Indent` and `IndentBackground` |
| `BaseDrawer.Indent` | `<div>` | Wraps the app's main UI, which scales down slightly while any drawer is open and follows the swipe back. `relative` |
| `BaseDrawer.IndentBackground` | `<div>` | A `fixed` full-screen layer seen around the scaled-down app. Place it right before `Indent` and give it a color |

Every part (but `Provider`) takes `className` and `render`. `Trigger` and `Close` also take `nativeButton` (set it to `false` when `render` doesn't render a `<button>`).

`BaseDrawer.Root` props:

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `swipeDirection` | `"down" \| "up" \| "left" \| "right"` | `"down"` | The swipe that dismisses the drawer. It also picks the edge the drawer sits on (`"down"` is a bottom sheet) |
| `open` / `defaultOpen` | `boolean` | `false` | Controlled / initial open state |
| `onOpenChange` | `(open, event, trigger) => void` | | Called with the new state, the DOM event that changed it (`undefined` when changed from code) and the trigger element it was opened from (`undefined` when no trigger opened it). Use `trigger.id` to set a controlled `triggerId` |
| `onOpenChangeComplete` | `(open) => void` | | Called after the open or close transition ends |
| `modal` | `boolean \| "trap-focus"` | `true` | `true` traps focus, locks page scroll and blocks outside pointer input. `"trap-focus"` only traps focus. `false` leaves the page usable |
| `disablePointerDismissal` | `boolean` | `false` | Keeps the drawer open on outside presses (and, when not modal, when focus leaves it) |
| `snapPoints` | `DrawerSnapPoint[]` | | Heights an `up` / `down` drawer rests at: a fraction of the viewport height (`0`–`1`), pixels (a number above `1`) or a `px` / `rem` string. `1` is the full height |
| `snapPoint` / `defaultSnapPoint` | `DrawerSnapPoint \| null` | first snap point | Controlled / initial snap point |
| `onSnapPointChange` | `(snapPoint, event) => void` | | Called with the new snap point and the DOM event that changed it |
| `snapToSequentialPoints` | `boolean` | `false` | Moves to the next snap point only, even after a fast swipe |
| `handle` | `DrawerHandle<Payload>` | | Connects triggers outside the drawer and opens it from code. Create one with `createDrawerHandle()`, which works like [`createDialogHandle`](createDialogHandle.md) |
| `triggerId` / `defaultTriggerId` | `string \| null` | | The trigger a controlled / initially open drawer belongs to |
| `children` | `ReactNode \| ({ payload }) => ReactNode` | | The parts, or a function that gets the payload of the trigger that opened the drawer |

`BaseDrawer.Popup` props:

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `size` | `"lg" \| "md" \| "sm" \| "xs"` | `"md"` | Width of a `left` / `right` drawer: `xs` 288px, `sm` 320px, `md` 384px, `lg` 512px. Never wider than the viewport. `up` / `down` drawers span the width (at most the viewport height minus 3rem) |
| `initialFocus` | `DialogFocusTarget` | the popup | The element focused on open: `true` (first tabbable element), `false`, a ref, or a function of the interaction type |
| `finalFocus` | `DialogFocusTarget` | `true` | The element focused on close. `true` is the trigger |
| `container` | `HTMLElement \| ShadowRoot \| RefObject \| null` | `<body>` | Where the popup is portaled to |
| `keepMounted` | `boolean` | `false` | Keeps the popup in the DOM while closed |
| `backdrop` | `boolean` | `true` | Set to `false` for no backdrop. Nested drawers never render one |
| `renderBackdrop` | `RenderProp<"div", DrawerBackdropState>` | | Style or replace the backdrop: `BaseDialog`'s black overlay, which also fades as the drawer is swiped away. A `className` on the element wins over the kit's conflicting classes |
| `renderViewport` | `RenderProp<"div", DrawerViewportState>` | | Style or replace the viewport: a `fixed` full-screen flex box (`z-50`, `pointer-events-none`) that places the popup against its edge and handles the swipes. State: `{ open, nested }` |
| `virtualKeyboard` | `boolean` | `false` | Keeps focused fields above the on-screen keyboard on mobile and sets `--drawer-keyboard-inset` on the viewport. For bottom drawers with form fields |
| `render` | `RenderProp<"div", DrawerPopupState>` | | The state is `{ open, nested, expanded, nestedDrawerOpen, nestedDrawerSwiping, swipeDirection, swiping }` |

`BaseDrawer.SwipeArea` props: `disabled`, and `swipeDirection` (the swipe that opens the drawer, the opposite of `BaseDrawer`'s by default). Its state is `{ open, swiping, swipeDirection, disabled }`.

Data attributes:

- Popup: `data-open` / `data-closed`, `data-starting-style` / `data-ending-style`, `data-swipe-direction`, `data-swiping` (while swiped), `data-swipe-dismiss` (closed by a swipe), `data-expanded` (at the full-height snap point), `data-nested-drawer-open` and `data-nested-drawer-swiping`.
- Backdrop: `data-open` / `data-closed`, `data-starting-style` / `data-ending-style`, `data-swiping`.
- Viewport: `data-open` / `data-closed`, `data-nested`.
- Swipe area: `data-open` / `data-closed`, `data-swiping`, `data-swipe-direction`, `data-disabled`.
- Indent and indent background: `data-active` / `data-inactive`.

CSS variables: the popup has `--drawer-swipe-movement-x` / `-y`, `--drawer-snap-point-offset`, `--drawer-height`, `--drawer-frontmost-height`, `--nested-drawers` and `--drawer-swipe-strength`. The backdrop and the indent have `--drawer-swipe-progress` (`0` open, `1` swiped away).

**Default classes.** A `className` replaces the kit's conflicting classes (`cn` merges them), and keeps the rest:

| Element | Kit classes | Notes |
|---------|-------------|-------|
| Viewport (`renderViewport`) | `pointer-events-none fixed inset-0 z-50 flex`, plus `items-*` / `justify-*` for the edge | Changing `items-*` / `justify-*` moves the popup off its edge |
| Popup | `pointer-events-auto relative overflow-y-auto overscroll-contain`, the `size` width (`left` / `right`) or `w-full max-h-[calc(100dvh-3rem)]` (`up` / `down`), `h-full max-w-[calc(100vw-3rem)]` (`left` / `right`), a `transform` that follows the swipe and the snap point, `transition-transform duration-450` with an ease-out curve, `select-none` while swiping | Leave `transform`, `translate-*` and `transition-*` alone, they slide it in and make it follow swipes. No colors, padding, border or radius: add your own |
| Backdrop (`renderBackdrop`) | `BaseDialog`'s backdrop (`fixed inset-0 z-50 bg-black`, …) with `opacity-[calc(0.2*(1-var(--drawer-swipe-progress)))]` and `dark:opacity-[calc(0.7*…)]` | A plain `opacity-50` replaces the calc, so the backdrop stops fading while the drawer is swiped. Keep the swipe progress in your value: `opacity-[calc(0.5*(1-var(--drawer-swipe-progress)))]`. Set it for `dark:` too. For a color with its own alpha, use `opacity-[calc(1-var(--drawer-swipe-progress))]` and the same with `dark:` |

**Indent effect:** wrap the app in `BaseDrawer.Provider`, put `BaseDrawer.IndentBackground` and then `BaseDrawer.Indent` (around the main UI) inside it, and give both a color:

```tsx
<BaseDrawer.Provider>
  <BaseDrawer.IndentBackground className="bg-black" />
  <BaseDrawer.Indent className="min-h-dvh bg-white">{children}</BaseDrawer.Indent>
</BaseDrawer.Provider>
```

**Nested drawers:** put a `BaseDrawer` inside another one's `Popup`. It opens on top, and the outer popup gets a light overlay while the inner one is open.
