# `BaseContextMenu`

Import from `@omer-x/tailwind-ui-kit/menu`. See the [README](../../README.md) for setup, theming and the other components.

A Base UI [`Context Menu`](https://base-ui.com/react/components/context-menu): a menu that opens at the pointer on right click or long press. `Popup` brings its portal and positioner, so a simple context menu needs no more than this:

```tsx
import { BaseContextMenu } from "@omer-x/tailwind-ui-kit/menu";

<BaseContextMenu.Root>
  <BaseContextMenu.Trigger className="h-40 rounded border border-dashed">Right click here</BaseContextMenu.Trigger>
  <BaseContextMenu.Popup className="rounded-md border bg-white shadow-lg">
    <BaseContextMenu.Item className="data-highlighted:bg-neutral-100" onClick={reload}>Reload</BaseContextMenu.Item>
    <BaseContextMenu.Separator className="bg-neutral-200" />
    <BaseContextMenu.LinkItem className="data-highlighted:bg-neutral-100" href="/help">Help</BaseContextMenu.LinkItem>
  </BaseContextMenu.Popup>
</BaseContextMenu.Root>
```

Like `BaseDialog`, the parts use dot notation, which works in server components too. Function props still need a client component. Every part except the root and `Trigger` is shared with `BaseMenu`, so one set of popup and item styles themes both.

| Part | Renders | Description |
|------|---------|-------------|
| `BaseContextMenu.Root` | nothing | Groups the parts and holds the open state |
| `BaseContextMenu.Trigger` | `<div>` | The area that opens the menu on right click or long press. `data-popup-open` while the menu is open |
| `BaseContextMenu.Popup` | `<div>` | The menu, portaled and placed at the pointer (or next to its submenu trigger), with scale and fade transitions. Scrolls when taller than the viewport. Optional backdrop |
| `BaseContextMenu.Arrow` | `<div>` | An arrow pointing at the anchor, inside `Popup`. Draw it yourself |
| `BaseContextMenu.Item` | `<div>` | An action. Closes the menu when clicked (`closeOnClick`, default `true`) |
| `BaseContextMenu.LinkItem` | `<a>` | A link. Use `render` for your router's link. Doesn't close the menu (`closeOnClick`, default `false`) |
| `BaseContextMenu.Separator` | `<div>` | A `1px` line between items (`my-1 h-px`). Give it a color with `className` |
| `BaseContextMenu.Group` | `<div>` | Groups related items, labelled by the `GroupLabel` inside it |
| `BaseContextMenu.GroupLabel` | `<div>` | The group's name (`text-xs font-medium`) |
| `BaseContextMenu.RadioGroup` | `<div>` | Holds `RadioItem`s: `value` / `defaultValue`, `onValueChange(value, event)`, `disabled` |
| `BaseContextMenu.RadioItem` | `<div>` | An option of a `RadioGroup` (`value`) |
| `BaseContextMenu.CheckboxItem` | `<div>` | A toggle: `checked` / `defaultChecked`, `onCheckedChange(checked, event)` |
| `BaseContextMenu.Submenu` | nothing | Holds a `SubmenuTrigger` and a nested `Popup`. Takes `open` / `defaultOpen`, `onOpenChange`, `onOpenChangeComplete`, `disabled`, `loopFocus`, `highlightItemOnHover` and `closeParentOnEsc` |
| `BaseContextMenu.SubmenuTrigger` | `<div>` | The item that opens its submenu, on click or hover (`openOnHover`, `delay`, `closeDelay`). `icon` is shown at the end (e.g. a chevron), with `iconClassName` for its `<span>` |

Every part that renders an element takes `className` and `render`.

Items (`Item`, `LinkItem`, `SubmenuTrigger`, `CheckboxItem`, `RadioItem`) share one layout: `flex items-center gap-2 px-3 py-1.5 text-sm`, no outline, faded and inert while disabled. They take `label` (the text for keyboard text navigation), and the `<div>` ones take `disabled` and `nativeButton` (set it to `true` when `render` renders a `<button>`). Style the highlighted item with `data-highlighted:`.

`CheckboxItem` and `RadioItem` put their indicator in a first `1rem` column, so labels line up whether it shows or not. Indicator props:

| Prop | Type | Description |
|------|------|-------------|
| `indicator` | `ReactNode` | Shown when checked, e.g. a check mark or a dot. Nothing by default |
| `renderIndicator` | `RenderProp<"span", State>` | Style or replace the indicator's `<span>` |
| `keepIndicatorMounted` | `boolean` | Keeps the indicator in the DOM when unchecked, e.g. to animate it out |
| `closeOnClick` | `boolean` | Closes the menu when clicked. Default `false` |

`BaseContextMenu.Root` props:

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `open` / `defaultOpen` | `boolean` | `false` | Controlled / initial open state |
| `onOpenChange` | `(open, event) => void` | | Called with the new state and the DOM event that changed it (`undefined` when changed from code) |
| `onOpenChangeComplete` | `(open) => void` | | Called after the open or close transition ends |
| `disabled` | `boolean` | `false` | Doesn't open, so the browser's own context menu shows |
| `loopFocus` | `boolean` | `true` | Arrow keys wrap from the last item to the first |
| `highlightItemOnHover` | `boolean` | `true` | Highlights items under the pointer. Turn it off to style `:hover` apart from `data-highlighted` |
| `orientation` | `"vertical" \| "horizontal"` | `"vertical"` | Which arrow keys move between items |

`BaseContextMenu.Popup` props:

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `side` / `align` | `MenuSide` / `MenuAlign` | at the pointer | Where the popup sits against its anchor (`"top"`, `"bottom"`, `"left"`, `"right"`, `"inline-start"`, `"inline-end"` / `"start"`, `"center"`, `"end"`). Submenus default to `"inline-end"` / `"start"` |
| `sideOffset` / `alignOffset` | `number \| MenuOffsetFunction` | | Offsets from the anchor, in pixels, or a function of the placement and sizes |
| `collisionPadding` | `number \| { top, right, bottom, left }` | `5` | Space kept from the viewport edges |
| `collisionBoundary` / `collisionAvoidance` | | `"clipping-ancestors"` | The area the popup stays inside, and how it avoids its edges (flip or shift) |
| `anchor` | `Element \| RefObject \| () => Element \| null` | the trigger | The element the popup is placed against |
| `disableAnchorTracking` | `boolean` | `false` | Stops following the anchor when it moves |
| `arrowPadding` | `number` | `5` | Minimum distance between an `Arrow` and the popup's corners |
| `sticky` | `boolean` | `false` | Stays in view while the anchor scrolls away |
| `positionMethod` | `"absolute" \| "fixed"` | `"absolute"` | Use `"fixed"` when the anchor is inside a fixed container |
| `positionerClassName` / `renderPositioner` | `string` / `RenderProp<"div", MenuPositionerState>` | | Style or replace the positioner, the `<div>` around the popup that places it (`z-50`) |
| `finalFocus` | `MenuFocusTarget` | `true` | The element focused on close: `true` (default), `false` (don't move focus), a ref, or a function of the interaction type |
| `container` | `HTMLElement \| ShadowRoot \| RefObject \| null` | `<body>` | Where the popup is portaled to |
| `keepMounted` | `boolean` | `false` | Keeps the popup in the DOM while closed |
| `backdrop` | `boolean` | `false` | Renders a transparent full-screen backdrop (`fixed inset-0`) behind the popup |
| `renderBackdrop` | `RenderProp<"div", MenuBackdropState>` | | Style or replace the backdrop. A `className` on the element wins over the kit's conflicting classes |
| `render` | `RenderProp<"div", MenuPopupState>` | | The state is `{ open, side, align, nested }` |

Data attributes: the popup has `data-open` / `data-closed`, `data-side`, `data-align`, `data-nested` (in a submenu) and `data-starting-style` / `data-ending-style` during transitions. Items have `data-highlighted` and `data-disabled`; checkbox and radio items and their indicators also have `data-checked` / `data-unchecked`.

**Submenus:** put a `Submenu` among the items, with a `SubmenuTrigger` and another `Popup` inside:

```tsx
<BaseContextMenu.Submenu>
  <BaseContextMenu.SubmenuTrigger icon={<ChevronRight />}>Share</BaseContextMenu.SubmenuTrigger>
  <BaseContextMenu.Popup className="rounded-md border bg-white shadow-lg">
    <BaseContextMenu.Item>Email</BaseContextMenu.Item>
  </BaseContextMenu.Popup>
</BaseContextMenu.Submenu>
```
