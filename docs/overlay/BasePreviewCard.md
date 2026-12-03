# `BasePreviewCard`

Import from `@omer-x/tailwind-ui-kit/overlay`. See the [README](../../README.md) for setup, theming and the other components.

A Base UI [`Preview Card`](https://base-ui.com/react/components/preview-card): a link that shows a preview of its destination when hovered or focused, without disrupting keyboard or screen reader navigation. `Popup` brings its portal and positioner (and an optional backdrop), so a preview card needs no more than this:

```tsx
import { BasePreviewCard } from "@omer-x/tailwind-ui-kit/overlay";

<BasePreviewCard.Root>
  <BasePreviewCard.Trigger render={<Link href="/wiki/typography" />}>typography</BasePreviewCard.Trigger>
  <BasePreviewCard.Popup className="w-64 rounded-md border bg-white p-4 shadow-lg" sideOffset={8}>
    The art of arranging type to make written language legible.
  </BasePreviewCard.Popup>
</BasePreviewCard.Root>
```

The parts use dot notation, which works in server components too. Function props still need a client component. The trigger is a real link: a click still navigates, so pass `href` or render your router's link through `render`. The popup is supplementary: it takes no focus and isn't announced, so keep the trigger's text meaningful on its own. Escape and a click outside close it.

| Part | Renders | Description |
|------|---------|-------------|
| `BasePreviewCard.Root` | nothing | Groups the parts and holds the open state |
| `BasePreviewCard.Trigger` | `<a>` | Opens the preview card on hover or focus. `data-popup-open` while its preview card is open |
| `BasePreviewCard.Popup` | `<div>` | The popup, portaled and placed against the trigger, with scale and fade transitions (skipped while `data-instant`) |
| `BasePreviewCard.Arrow` | `<div>` | An arrow pointing at the trigger, inside `Popup`. `data-side`, `data-align`, `data-uncentered`. Draw it yourself |
| `BasePreviewCard.Viewport` | `<div>` | Animates the content when one preview card is opened by several triggers and its content depends on the trigger. `data-activation-direction`, `data-transitioning` |

`BasePreviewCard.Root` props:

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `open` / `defaultOpen` | `boolean` | `false` | Controlled / initial open state |
| `onOpenChange` | `(open, event, trigger) => void` | | Called with the new state, the DOM event that changed it (`undefined` when changed from code) and the trigger element it was opened from (`undefined` when no trigger opened it). Use `trigger.id` to set a controlled `triggerId` |
| `onOpenChangeComplete` | `(open) => void` | | Called after the open or close transition ends |
| `actionsRef` | `RefObject<PreviewCardActions>` | | `actionsRef.current?.close()` |
| `handle` | `PreviewCardHandle<Payload>` | | Connects triggers outside the preview card and opens it from code (see [`createPreviewCardHandle`](createPreviewCardHandle.md)) |
| `triggerId` / `defaultTriggerId` | `string \| null` | | The trigger a controlled / initially open preview card belongs to |
| `children` | `ReactNode \| ({ payload }) => ReactNode` | | The parts, or a function that gets the payload of the trigger that opened the preview card |

`BasePreviewCard.Trigger` props:

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `delay` / `closeDelay` | `number` | `600` / `300` | The waits before opening and closing, in ms |
| `handle` / `payload` | `PreviewCardHandle<Payload>` / `Payload` | | Connects a trigger outside its `BasePreviewCard`, and the payload it passes |
| `render` | `RenderProp<"a", PreviewCardTriggerState>` | | The state is `{ open }`. Use it to render your router's link (e.g. `render={<Link href="…" />}`) |

`BasePreviewCard.Popup` props:

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `side` / `align` | `PreviewCardSide` / `PreviewCardAlign` | `"bottom"` / `"center"` | Where the popup sits against the trigger (`"top"`, `"bottom"`, `"left"`, `"right"`, `"inline-start"`, `"inline-end"` / `"start"`, `"center"`, `"end"`). It flips when there's no room |
| `sideOffset` / `alignOffset` | `number \| PreviewCardOffsetFunction` | | Offsets from the anchor, in pixels, or a function of the placement and sizes |
| `collisionPadding` | `number \| { top, right, bottom, left }` | `5` | Space kept from the viewport edges |
| `collisionBoundary` / `collisionAvoidance` | | `"clipping-ancestors"` | The area the popup stays inside, and how it avoids its edges (flip or shift) |
| `anchor` | `Element \| RefObject \| () => Element \| null` | the trigger | The element the popup is placed against |
| `disableAnchorTracking` | `boolean` | `false` | Stops following the anchor when it moves |
| `arrowPadding` | `number` | `5` | Minimum distance between an `Arrow` and the popup's corners |
| `sticky` | `boolean` | `false` | Stays in view while the anchor scrolls away |
| `positionMethod` | `"absolute" \| "fixed"` | `"absolute"` | Use `"fixed"` when the anchor is inside a fixed container |
| `positionerClassName` / `renderPositioner` | `string` / `RenderProp<"div", PreviewCardPositionerState>` | | Style or replace the positioner, the `<div>` around the popup that places it (`z-50`) |
| `backdrop` | `boolean` | `false` | Renders a backdrop behind the popup (`fixed inset-0`, transparent until you style it) |
| `renderBackdrop` | `RenderProp<"div", PreviewCardBackdropState>` | | Style or replace the backdrop. Its `className` wins over the kit's |
| `container` | `HTMLElement \| ShadowRoot \| RefObject \| null` | `<body>` | Where the popup is portaled to |
| `keepMounted` | `boolean` | `false` | Keeps the popup in the DOM while closed |
| `render` | `RenderProp<"div", PreviewCardPopupState>` | | The state is `{ open, side, align, instant }` |

Data attributes: the popup has `data-open` / `data-closed`, `data-side`, `data-align` and `data-starting-style` / `data-ending-style` during transitions. `data-instant` is set when the transition should be skipped: `"dismiss"` (closed by Escape or an outside click) or `"focus"` (opened or closed by keyboard focus). The popup's own transition is turned off then (`data-instant:transition-none`). The backdrop has `data-open` / `data-closed` and the transition attributes.
