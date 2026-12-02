# `BaseToast`

Import from `@omer-x/tailwind-ui-kit/feedback`. See the [README](../../README.md) for setup, theming and the other components.

A Base UI [`Toast`](https://base-ui.com/react/components/toast): short notifications that stack in a corner of the screen and close by themselves. Toasts live in a [`ToastProvider`](../providers/ToastProvider.md), are created with [`useToast`](../feedback/useToast.md) (or a [`createToastManager`](../feedback/createToastManager.md) manager outside React) and are shown by one `BaseToast.Viewport`, which renders each toast with your parts.

Theme it once, next to the provider:

```tsx
// src/components/Toasts.tsx
"use client";
import { BaseToast } from "@omer-x/tailwind-ui-kit/feedback";
import { ToastProvider } from "@omer-x/tailwind-ui-kit/providers";
import type { ReactNode } from "react";

const Toasts = ({ children }: { children: ReactNode }) => (
  <ToastProvider>
    {children}
    <BaseToast.Viewport>
      {toast => (
        <BaseToast.Root
          toast={toast}
          className="rounded-md border bg-white p-4 shadow-lg data-[type=error]:border-red-300 data-[type=error]:bg-red-50"
        >
          <BaseToast.Content className="pr-6">
            <BaseToast.Title className="font-semibold" />
            <BaseToast.Description className="text-neutral-600" />
            <BaseToast.Action className="mt-2 rounded border px-2 py-1 text-xs" />
            <BaseToast.Close aria-label="Close" className="absolute top-2 right-2"><XIcon /></BaseToast.Close>
          </BaseToast.Content>
        </BaseToast.Root>
      )}
    </BaseToast.Viewport>
  </ToastProvider>
);

export default Toasts;
```

Then show toasts from any client component inside it:

```tsx
const { add } = useToast();

add({ title: "Saved", description: "Your changes were saved.", type: "success" });
```

| Part | Renders | Description |
|------|---------|-------------|
| `BaseToast.Viewport` | `<div>` | The region the toasts are shown in (`role="region"`, `aria-label="Notifications"`: pass your own `aria-label` to translate it), with its portal. Fixed to the bottom right corner (`fixed right-4 bottom-4 z-60 w-80`), above dialogs; move it with `className`. F6 moves focus into it. `data-expanded` while hovered or focused |
| `BaseToast.Root` | `<div>` | One toast (`role="dialog"`, or `"alertdialog"` for `priority: "high"`), named by its title and described by its description. In the viewport, toasts stack from the bottom: the newest in front, older ones peeking behind it, all of them spread out while the viewport is expanded. It can be swiped away. An anchored toast is placed next to its anchor instead (see below) |
| `BaseToast.Content` | `<div>` | The toast's content. Hidden (`data-behind`) while the toast is behind another one in a collapsed stack |
| `BaseToast.Title` | `<h2>` | Shows the toast's `title` unless it has children. Renders nothing when both are empty |
| `BaseToast.Description` | `<p>` | Shows the toast's `description` unless it has children. Renders nothing when both are empty |
| `BaseToast.Action` | `<button>` | Gets the toast's `actionProps` (`children`, `onClick`, …). Renders nothing without children |
| `BaseToast.Close` | `<button>` | Closes the toast. Give it an `aria-label` when its content is an icon. It is `aria-hidden` until the viewport is expanded or focus is inside the toast |
| `BaseToast.Arrow` | `<div>` | Points at an anchored toast's anchor. Size and draw it with `className` or `children`. `data-side`, `data-align`, `data-uncentered` |

Every part takes `className` and `render`.

`BaseToast.Viewport` props:

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `children` | `(toast: ToastObject<Data>) => ReactNode` | | Renders one toast, usually a `BaseToast` (no `key` needed) |
| `container` | `HTMLElement \| ShadowRoot \| RefObject \| null` | `<body>` | Where the viewport is portaled to |
| `render` | `RenderProp<"div", ToastViewportState>` | | The state is `{ expanded }` |

`BaseToast.Root` props:

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `toast` | `ToastObject` | | The toast to show, from the viewport's children function |
| `swipeDirection` | `ToastSwipeDirection \| ToastSwipeDirection[]` | `["down", "right"]` | The directions (`"up"`, `"down"`, `"left"`, `"right"`) it can be swiped to close it. Anchored toasts can't be swiped |
| `positionerClassName` | `string` | | Classes for an anchored toast's positioner, the `<div>` that places it (`z-60`) |
| `renderPositioner` | `RenderProp<"div", ToastPositionerState>` | | The state is `{ side, align, anchorHidden }` |
| `render` | `RenderProp<"div", ToastState>` | | The state is `{ transitionStatus, expanded, limited, type, swiping, swipeDirection }` |

`Title`, `Description`, `Action` and `Close` render functions get `{ type }`. `Action` and `Close` take `nativeButton={false}` when `render` isn't a `<button>`.

Data attributes: every part except the viewport and the arrow has `data-type` (the toast's `type`). `BaseToast` also has `data-expanded`, `data-limited` (over the provider's `limit`; the kit hides it), `data-swiping`, `data-swipe-direction` and `data-starting-style` / `data-ending-style` during its transitions. `BaseToast.Content` has `data-expanded` and `data-behind`.

**Default classes.** A `className` replaces the kit's conflicting classes (`cn` merges them), and keeps the rest:

| Element | Kit classes | Notes |
|---------|-------------|-------|
| Viewport | `fixed right-4 bottom-4 z-60 w-80 max-w-[calc(100vw-2rem)] outline-hidden` | Move or resize it freely (`left-4`, `top-4`, `w-96`, …). `z-60` keeps toasts above dialogs (`z-50`) |
| Root (stacked) | `absolute right-0 bottom-0 w-full`, its height and `z-index`, a `transform` that stacks it and follows swipes, `transition-[transform,opacity,height] duration-500`, and `transform` / `opacity` classes for `data-starting-style`, `data-ending-style` and `data-limited` | Style only its look: border, background, shadow, radius, padding, text. Your own `position`, `w-*` / `h-*`, `z-*`, `transform` / `translate-*` / `scale-*`, `opacity-*`, `transition-*` / `duration-*` / `ease-*` or `data-starting-style:*` / `data-ending-style:*` classes win over the kit's and break the stacking and the swipe animations |
| Root (anchored) | `origin-(--transform-origin) transition-[scale,opacity] duration-150`, `scale-90 opacity-0` while starting / ending | |
| Positioner (anchored) | `z-60` | Change it with `positionerClassName` |
| Content | none | |

**Types.** `type` is any string, set as `data-type`. The kit defines no type names: style yours with `data-[type=…]:` variants. Form messages fit as they are: `add({ type: m.type, description: m.text })` for each message of [`useFormMessages`](../form/useFormMessages.md) (`"error"` or `"warning"`).

**Anchored toasts.** A toast created with `positionerProps.anchor` is wrapped in a positioner and placed against that element, like a tooltip that closes by itself (e.g. "Copied" next to a copy button). It fades and scales in instead of stacking. Put a `BaseToast.Arrow` in it to point at the anchor:

```tsx
add({ title: "Copied", positionerProps: { anchor: buttonRef.current, side: "top", sideOffset: 8 } });
```

`positionerProps` (`ToastPositionerOptions`) takes `anchor`, `side` (`"top"`), `align` (`"center"`), `sideOffset` (`0`), `alignOffset` (`0`), `collisionPadding` (`5`), `arrowPadding` (`5`), `sticky`, `positionMethod` (`"absolute"`) and `disableAnchorTracking`. Anchored and stacked toasts usually get separate providers (and viewports) so they don't share a stack and a `limit`.
