# `BaseTooltip`

Import from `@omer-x/tailwind-ui-kit/overlay`. See the [README](../../README.md) for setup, theming and the other components.

A Base UI [`Tooltip`](https://base-ui.com/react/components/tooltip): a popup that shows a hint when its trigger is hovered or focused. `Popup` brings its portal and positioner, so a tooltip needs no more than this:

```tsx
import { BaseTooltip } from "@omer-x/tailwind-ui-kit/overlay";

<BaseTooltip.Root>
  <BaseTooltip.Trigger render={<Button />}>Save</BaseTooltip.Trigger>
  <BaseTooltip.Popup className="rounded bg-neutral-900 px-2 py-1 text-xs text-white" sideOffset={8}>
    Saves your changes
    <BaseTooltip.Arrow className="size-2 rotate-45 bg-neutral-900 data-[side=top]:-bottom-1 data-[side=bottom]:-top-1" />
  </BaseTooltip.Popup>
</BaseTooltip.Root>
```

The parts use dot notation, which works in server components too. Function props still need a client component. A tooltip is only a visual hint: it isn't announced to screen readers, so keep the trigger's accessible name (text or `aria-label`) meaningful without it.

| Part | Renders | Description |
|------|---------|-------------|
| `BaseTooltip.Root` | nothing | Groups the parts and holds the open state |
| `BaseTooltip.Trigger` | `<button>` | Opens the tooltip on hover (after `delay`) or keyboard focus. `data-popup-open` while its tooltip is open, `data-trigger-disabled` when `disabled` |
| `BaseTooltip.Popup` | `<div>` | The tooltip, portaled and placed against the trigger, with scale and fade transitions (skipped while `data-instant`) |
| `BaseTooltip.Arrow` | `<div>` | An arrow pointing at the trigger, inside `Popup`. `data-side`, `data-align`, `data-uncentered`. Draw it yourself |
| `BaseTooltip.Viewport` | `<div>` | Animates the content when one tooltip is opened by several triggers and its content depends on the trigger. `data-activation-direction`, `data-transitioning` |
| `BaseTooltip.Provider` | nothing | The same component as [`TooltipProvider`](../providers/TooltipProvider.md) |

`BaseTooltip.Root` props:

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `open` / `defaultOpen` | `boolean` | `false` | Controlled / initial open state |
| `onOpenChange` | `(open, event, trigger) => void` | | Called with the new state, the DOM event that changed it (`undefined` when changed from code) and the trigger element it was opened from (`undefined` when no trigger opened it). Use `trigger.id` to set a controlled `triggerId` |
| `onOpenChangeComplete` | `(open) => void` | | Called after the open or close transition ends |
| `disableHoverablePopup` | `boolean` | `false` | Closes the tooltip as soon as the pointer leaves the trigger, even onto the popup |
| `trackCursorAxis` | `"none" \| "x" \| "y" \| "both"` | `"none"` | Makes the popup follow the pointer along this axis |
| `disabled` | `boolean` | `false` | No trigger opens the tooltip |
| `actionsRef` | `RefObject<TooltipActions>` | | `actionsRef.current?.close()` |
| `handle` | `TooltipHandle<Payload>` | | Connects triggers outside the tooltip and opens it from code (see below) |
| `triggerId` / `defaultTriggerId` | `string \| null` | | The trigger a controlled / initially open tooltip belongs to |
| `children` | `ReactNode \| ({ payload }) => ReactNode` | | The parts, or a function that gets the payload of the trigger that opened the tooltip |

`BaseTooltip.Trigger` props:

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `delay` | `number` | `600` | The wait before opening on hover, in ms. Overrides `TooltipProvider`'s |
| `closeDelay` | `number` | `0` | The wait before closing, in ms. Overrides `TooltipProvider`'s |
| `closeOnClick` | `boolean` | `true` | Closes the tooltip when the trigger is clicked |
| `disabled` | `boolean` | `false` | Stops this trigger from opening the tooltip. The element stays enabled: to disable the button too, pass `disabled` to the `render` element |
| `handle` / `payload` | `TooltipHandle<Payload>` / `Payload` | | Connects a trigger outside its `BaseTooltip`, and the payload it passes (see below) |
| `render` | `RenderProp<"button", TooltipTriggerState>` | | The state is `{ open }`. Use it to render your themed button, or any other element |

`BaseTooltip.Popup` props:

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `side` / `align` | `TooltipSide` / `TooltipAlign` | `"top"` / `"center"` | Where the popup sits against the trigger (`"top"`, `"bottom"`, `"left"`, `"right"`, `"inline-start"`, `"inline-end"` / `"start"`, `"center"`, `"end"`). It flips when there's no room |
| `sideOffset` / `alignOffset` | `number \| TooltipOffsetFunction` | | Offsets from the anchor, in pixels, or a function of the placement and sizes |
| `collisionPadding` | `number \| { top, right, bottom, left }` | `5` | Space kept from the viewport edges |
| `collisionBoundary` / `collisionAvoidance` | | `"clipping-ancestors"` | The area the popup stays inside, and how it avoids its edges (flip or shift) |
| `anchor` | `Element \| RefObject \| () => Element \| null` | the trigger | The element the popup is placed against |
| `disableAnchorTracking` | `boolean` | `false` | Stops following the anchor when it moves |
| `arrowPadding` | `number` | `5` | Minimum distance between an `Arrow` and the popup's corners |
| `sticky` | `boolean` | `false` | Stays in view while the anchor scrolls away |
| `positionMethod` | `"absolute" \| "fixed"` | `"absolute"` | Use `"fixed"` when the anchor is inside a fixed container |
| `positionerClassName` / `renderPositioner` | `string` / `RenderProp<"div", TooltipPositionerState>` | | Style or replace the positioner, the `<div>` around the popup that places it (`z-50`) |
| `container` | `HTMLElement \| ShadowRoot \| RefObject \| null` | `<body>` | Where the popup is portaled to |
| `keepMounted` | `boolean` | `false` | Keeps the popup in the DOM while closed |
| `render` | `RenderProp<"div", TooltipPopupState>` | | The state is `{ open, side, align, instant }` |

Data attributes: the popup has `data-open` / `data-closed`, `data-side`, `data-align` and `data-starting-style` / `data-ending-style` during transitions. `data-instant` is set when the transition should be skipped: `"delay"` (another tooltip was just open), `"focus"` (opened by keyboard focus) or `"dismiss"` (closed by Escape or a click). The popup's own transition is turned off then (`data-instant:transition-none`).
