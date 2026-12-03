# `BaseNavigationMenu`

Import from `@omer-x/tailwind-ui-kit/navigation`. See the [README](../../README.md) for setup, theming and the other components.

A Base UI [`Navigation Menu`](https://base-ui.com/react/components/navigation-menu): website navigation made of links and menus. Each item is a link, or a trigger with the content it opens. The open content is shown in one shared popup, which moves and resizes between triggers:

```tsx
import { BaseNavigationMenu } from "@omer-x/tailwind-ui-kit/navigation";

<BaseNavigationMenu.Root>
  <BaseNavigationMenu.List className="gap-1">
    <BaseNavigationMenu.Item>
      <BaseNavigationMenu.Trigger className="rounded px-3 py-2">
        Overview
        <BaseNavigationMenu.Icon className="data-popup-open:rotate-180"><ChevronDown /></BaseNavigationMenu.Icon>
      </BaseNavigationMenu.Trigger>
      <BaseNavigationMenu.Content className="p-2">
        <BaseNavigationMenu.Link href="/docs/quick-start">Quick start</BaseNavigationMenu.Link>
        <BaseNavigationMenu.Link href="/docs/theming">Theming</BaseNavigationMenu.Link>
      </BaseNavigationMenu.Content>
    </BaseNavigationMenu.Item>
    <BaseNavigationMenu.Item>
      <BaseNavigationMenu.Link href="/blog" className="rounded px-3 py-2">Blog</BaseNavigationMenu.Link>
    </BaseNavigationMenu.Item>
  </BaseNavigationMenu.List>
  <BaseNavigationMenu.Popup className="rounded-md bg-white shadow-lg" sideOffset={8}>
    <BaseNavigationMenu.Viewport />
  </BaseNavigationMenu.Popup>
</BaseNavigationMenu.Root>
```

The parts are reached with dot notation (`BaseNavigationMenu.Item`), which works in server components too. Function props (render functions, handlers such as `onValueChange`) can only be passed from a client component, e.g. your app's themed wrapper.

| Part | Renders | Description |
|------|---------|-------------|
| `BaseNavigationMenu.Root` | `<nav>` (`<div>` when nested) | Groups the parts and holds which item is open |
| `BaseNavigationMenu.List` | `<ul>` | Groups the items. A flex row: add `flex-col` for a vertical menu |
| `BaseNavigationMenu.Item` | `<li>` | A link, or a trigger with its content |
| `BaseNavigationMenu.Trigger` | `<button>` | Opens its item's content on click or hover. An `inline-flex` row with a focus outline |
| `BaseNavigationMenu.Icon` | `<span aria-hidden>` | Optional, inside a trigger. Holds your icon (`children`), with a `transform` transition. No glyph of its own |
| `BaseNavigationMenu.Content` | `<div>` | What a trigger opens. Put it next to the trigger: it is shown inside `Viewport`. Fades, and slides in from the side of the previous trigger |
| `BaseNavigationMenu.Link` | `<a>` | A link, in the list or in a content. Has a focus outline |
| `BaseNavigationMenu.Popup` | `<nav>` | The popup, with its portal, positioner and an optional backdrop. Takes the open content's size and animates between triggers |
| `BaseNavigationMenu.Viewport` | `<div>` | Where the open content is shown. Put it inside `Popup` (or inside a nested menu, to show its content inline). `relative`, full size, clips the sliding contents |
| `BaseNavigationMenu.Arrow` | `<div>` | Optional, inside `Popup`. Points at the open trigger. Size and draw it with `className` or `children` |

Every part takes `className` and `render`.

## Router links

`Link` takes your router's link component through `render`. `active` marks the current page:

```tsx
import Link from "next/link";

<BaseNavigationMenu.Link render={<Link href="/blog" />} active={pathname === "/blog"}>Blog</BaseNavigationMenu.Link>
```

Links don't close the menu unless they have `closeOnClick`. With client-side routing the page doesn't reload, so set it on links inside a content.

## Props

`BaseNavigationMenu.Root` props:

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` / `defaultValue` | `Value \| null` | `null` | Controlled / initial `value` of the open item. `null` closes the menu |
| `onValueChange` | `(value, event) => void` | | Called with the newly open item's `value` (`null` when the menu closes) and the DOM event that changed it |
| `onOpenChangeComplete` | `(open) => void` | | Called after the open or close transition ends |
| `delay` | `number` | `50` | The wait before a hovered trigger opens its content, in milliseconds |
| `closeDelay` | `number` | `50` | The wait before the content closes once the pointer leaves, in milliseconds |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | The direction of the arrow keys that move between items. Style the list yourself (`flex-col`) |
| `actionsRef` | `RefObject<NavigationMenuActions \| null>` | | `actionsRef.current?.close()` closes the menu from code |
| `render` | `RenderProp<"nav", NavigationMenuState>` | | The state is `{ open, nested }` |

`BaseNavigationMenu.Item` takes `value` (identifies the item in the menu's `value`, generated when missing).

`BaseNavigationMenu.Trigger` takes `disabled` and `nativeButton` (set to `false` when `render` doesn't render a `<button>`). Its `render` is a `RenderProp<"button", NavigationMenuTriggerState>` (`{ open, disabled }`).

`BaseNavigationMenu.Content` takes `keepMounted` (keeps the content in the DOM while closed, e.g. so crawlers see its links). Its state is `{ open, transitionStatus, activationDirection }`.

`BaseNavigationMenu.Link` props:

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `render` | `RenderProp<"a", NavigationMenuLinkState>` | | Your router's link. The state is `{ active }` |
| `active` | `boolean` | `false` | Marks the current page: sets `aria-current="page"` and `data-active` |
| `closeOnClick` | `boolean` | `false` | Closes the menu when the link is clicked |

`BaseNavigationMenu.Popup` props (plus the `<nav>` props):

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `side` | `"top" \| "bottom" \| "left" \| "right" \| "inline-start" \| "inline-end"` | `"bottom"` | The side of the trigger the popup is placed on. It flips when there's no room |
| `align` | `"start" \| "center" \| "end"` | `"center"` | How the popup is aligned to that side |
| `sideOffset` / `alignOffset` | `number \| NavigationMenuOffsetFunction` | `0` | The gap to the trigger / the shift along its side, in pixels |
| `collisionPadding` | `number \| { top?, right?, bottom?, left? }` | `5` | The space kept between the popup and the edges of the viewport |
| `collisionBoundary` | `"clipping-ancestors" \| Element \| Element[] \| Rect` | `"clipping-ancestors"` | The area the popup stays inside |
| `collisionAvoidance` | `NavigationMenuCollisionAvoidance` | | How the popup avoids those edges (`flip`, `shift` or `none`) |
| `anchor` | `Element \| RefObject \| () => Element \| null` | the open trigger | The element the popup is placed against |
| `disableAnchorTracking` | `boolean` | `false` | Stops following the anchor when it moves |
| `arrowPadding` | `number` | `5` | The minimum distance between `Arrow` and the popup's corners |
| `sticky` | `boolean` | `false` | Keeps the popup in view while its anchor scrolls out of view |
| `positionMethod` | `"absolute" \| "fixed"` | `"absolute"` | Use `"fixed"` when the menu is inside a fixed header |
| `positionerClassName` / `renderPositioner` | `string` / `RenderProp<"div", NavigationMenuPositionerState>` | | Style or replace the positioner, the `<div>` that places the popup (`z-50`, moves with a transition) |
| `container` | `HTMLElement \| ShadowRoot \| RefObject \| null` | `<body>` | Where the popup is portaled to |
| `keepMounted` | `boolean` | `false` | Keeps the popup in the DOM while the menu is closed |
| `backdrop` / `renderBackdrop` | `boolean` / `RenderProp<"div", NavigationMenuBackdropState>` | `false` | Renders a backdrop behind the popup: a transparent `fixed inset-0` layer until you style it |
| `render` | `RenderProp<"nav", NavigationMenuPopupState>` | | The state is `{ open, transitionStatus, side, align, anchorHidden }` |

A `className` on a `render*` element wins over the kit's conflicting classes.

## Sizes and transitions

The popup's size is the open content's: the kit sets `h-(--popup-height) w-(--popup-width)` on it and transitions `width`, `height`, `opacity` and `scale`. The positioner transitions `top` / `left` / `right` / `bottom`, so the popup glides between triggers (not while `data-instant`). Give contents their own width (they are `w-max` by default) and the popup follows. The positioner also exposes `--positioner-width`, `--positioner-height`, `--available-width` and `--available-height`.

## Nested menus

Put a `BaseNavigationMenu` inside a `Content` to nest one. It renders a `<div>`. Give it its own `Popup` (e.g. `side="right"`) for a flyout, or a plain `Viewport` to show its content inline.

## Data attributes

- Trigger: `data-popup-open` while its content is open, `data-disabled`.
- Icon: `data-popup-open` while its item's content is open.
- Content: `data-open` / `data-closed`, `data-activation-direction` (`left`, `right`, `up` or `down`: where its trigger is, relative to the one open before) and `data-starting-style` / `data-ending-style` during its transition.
- Link: `data-active` for the current page.
- Popup: `data-open` / `data-closed`, `data-side`, `data-align`, `data-anchor-hidden`, `data-starting-style` / `data-ending-style`.
- Positioner: the popup's attributes plus `data-instant`.
- Backdrop: `data-open` / `data-closed`, `data-starting-style` / `data-ending-style`.
- Arrow: `data-side`, `data-align`, `data-uncentered`.
