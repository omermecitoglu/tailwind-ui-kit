# `BasePopover`

Import from `@omer-x/tailwind-ui-kit/overlay`. See the [README](../../README.md) for setup, theming and the other components.

A Base UI [`Popover`](https://base-ui.com/react/components/popover): an accessible popup anchored to a trigger that opens on click. `Popup` brings its portal and positioner (and an optional backdrop), so a popover needs no more than this:

```tsx
import { BasePopover } from "@omer-x/tailwind-ui-kit/overlay";

<BasePopover.Root>
  <BasePopover.Trigger render={<Button />}>Notifications</BasePopover.Trigger>
  <BasePopover.Popup className="w-64 rounded-md border bg-white p-4 shadow-lg" sideOffset={8}>
    <BasePopover.Title className="font-semibold">Notifications</BasePopover.Title>
    <BasePopover.Description>You are all caught up.</BasePopover.Description>
    <BasePopover.Close>Dismiss</BasePopover.Close>
  </BasePopover.Popup>
</BasePopover.Root>
```

The parts use dot notation, which works in server components too. Function props still need a client component. The popup has `role="dialog"`, named by `Title` and described by `Description`. When it opens, focus moves to its first tabbable element. When it closes, focus goes back to the trigger. Escape and a click outside close it.

| Part | Renders | Description |
|------|---------|-------------|
| `BasePopover.Root` | nothing | Groups the parts and holds the open state |
| `BasePopover.Trigger` | `<button>` | Opens the popover on click (and on hover with `openOnHover`). `data-popup-open` while its popover is open |
| `BasePopover.Popup` | `<div>` | The popup, portaled and placed against the trigger, with scale and fade transitions (skipped while `data-instant`) |
| `BasePopover.Arrow` | `<div>` | An arrow pointing at the trigger, inside `Popup`. `data-side`, `data-align`, `data-uncentered`. Draw it yourself |
| `BasePopover.Viewport` | `<div>` | Animates the content when one popover is opened by several triggers and its content depends on the trigger. `data-activation-direction`, `data-transitioning` |
| `BasePopover.Title` | `<h2>` | Names the popup |
| `BasePopover.Description` | `<p>` | Describes the popup |
| `BasePopover.Close` | `<button>` | Closes the popover |

The kit adds no styles to `Title`, `Description` and `Close`.

`BasePopover.Root` props:

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `open` / `defaultOpen` | `boolean` | `false` | Controlled / initial open state |
| `onOpenChange` | `(open, event, trigger) => void` | | Called with the new state, the DOM event that changed it (`undefined` when changed from code) and the trigger element it was opened from (`undefined` when no trigger opened it). Use `trigger.id` to set a controlled `triggerId` |
| `onOpenChangeComplete` | `(open) => void` | | Called after the open or close transition ends |
| `modal` | `boolean \| "trap-focus"` | `false` | `true` locks page scroll, blocks the pointer outside and traps focus. `"trap-focus"` only traps focus. Render a `Close` inside the popup (visually hidden if needed, e.g. `sr-only`) so focus can be trapped and touch screen readers can leave |
| `actionsRef` | `RefObject<PopoverActions>` | | `actionsRef.current?.close()` |
| `handle` | `PopoverHandle<Payload>` | | Connects triggers outside the popover and opens it from code (see [`createPopoverHandle`](createPopoverHandle.md)) |
| `triggerId` / `defaultTriggerId` | `string \| null` | | The trigger a controlled / initially open popover belongs to |
| `children` | `ReactNode \| ({ payload }) => ReactNode` | | The parts, or a function that gets the payload of the trigger that opened the popover |

`BasePopover.Trigger` props:

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `openOnHover` | `boolean` | `false` | Also opens the popover when the trigger is hovered |
| `delay` / `closeDelay` | `number` | `300` / `0` | The waits before opening and closing on hover, in ms. Need `openOnHover` |
| `handle` / `payload` | `PopoverHandle<Payload>` / `Payload` | | Connects a trigger outside its `BasePopover`, and the payload it passes |
| `nativeButton` | `boolean` | `true` | Set to `false` when `render` doesn't render a `<button>` |
| `render` | `RenderProp<"button", PopoverTriggerState>` | | The state is `{ disabled, open }`. Use it to render your themed button, or any other element |

`BasePopover.Popup` props:

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `side` / `align` | `PopoverSide` / `PopoverAlign` | `"bottom"` / `"center"` | Where the popup sits against the trigger (`"top"`, `"bottom"`, `"left"`, `"right"`, `"inline-start"`, `"inline-end"` / `"start"`, `"center"`, `"end"`). It flips when there's no room |
| `sideOffset` / `alignOffset` | `number \| PopoverOffsetFunction` | | Offsets from the anchor, in pixels, or a function of the placement and sizes |
| `collisionPadding` | `number \| { top, right, bottom, left }` | `5` | Space kept from the viewport edges |
| `collisionBoundary` / `collisionAvoidance` | | `"clipping-ancestors"` | The area the popup stays inside, and how it avoids its edges (flip or shift) |
| `anchor` | `Element \| RefObject \| () => Element \| null` | the trigger | The element the popup is placed against |
| `disableAnchorTracking` | `boolean` | `false` | Stops following the anchor when it moves |
| `arrowPadding` | `number` | `5` | Minimum distance between an `Arrow` and the popup's corners |
| `sticky` | `boolean` | `false` | Stays in view while the anchor scrolls away |
| `positionMethod` | `"absolute" \| "fixed"` | `"absolute"` | Use `"fixed"` when the anchor is inside a fixed container |
| `positionerClassName` / `renderPositioner` | `string` / `RenderProp<"div", PopoverPositionerState>` | | Style or replace the positioner, the `<div>` around the popup that places it (`z-50`) |
| `initialFocus` / `finalFocus` | `PopoverFocusTarget` | | The element focused when the popover opens / closes: `false` to not move focus, a ref, or a function of the interaction type (`"mouse"`, `"touch"`, `"pen"`, `"keyboard"`) |
| `backdrop` | `boolean` | `false` | Renders a backdrop behind the popup (`fixed inset-0`, transparent until you style it) |
| `renderBackdrop` | `RenderProp<"div", PopoverBackdropState>` | | Style or replace the backdrop. Its `className` wins over the kit's |
| `container` | `HTMLElement \| ShadowRoot \| RefObject \| null` | `<body>` | Where the popup is portaled to |
| `keepMounted` | `boolean` | `false` | Keeps the popup in the DOM while closed |
| `render` | `RenderProp<"div", PopoverPopupState>` | | The state is `{ open, side, align, instant }` |

Data attributes: the popup has `data-open` / `data-closed`, `data-side`, `data-align` and `data-starting-style` / `data-ending-style` during transitions. `data-instant` is set when the transition should be skipped: `"click"` (opened or closed by a keyboard click), `"dismiss"` (closed by Escape or an outside click), `"focus"` (closed because focus left it) or `"trigger-change"`. The popup's own transition is turned off then (`data-instant:transition-none`). The backdrop has `data-open` / `data-closed` and the transition attributes.
