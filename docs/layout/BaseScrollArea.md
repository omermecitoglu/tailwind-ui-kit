# `BaseScrollArea`

Import from `@omer-x/tailwind-ui-kit/layout`. See the [README](../../README.md) for setup, theming and the other components.

A Base UI [`Scroll Area`](https://base-ui.com/react/components/scroll-area): a native scroll container with custom scrollbars. Wheel, touch and keyboard scrolling stay native. The browser's scrollbars are hidden, and the kit's scrollbars are plain `<div>`s you color yourself. It renders the root `<div>`, the viewport (the element that scrolls), the content and the scrollbars.

Give the root a height (`h-64`) or a maximum height (`max-h-64`), and color the thumbs:

```tsx
import { BaseScrollArea } from "@omer-x/tailwind-ui-kit/layout";

<BaseScrollArea
  className="h-64 rounded border border-neutral-300"
  contentClassName="p-3"
  scrollbarClassName="m-0.5"
  thumbClassName="bg-neutral-400 hover:bg-neutral-500"
>
  {longContent}
</BaseScrollArea>
```

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `children` | `ReactNode` | | The scrollable content |
| `scrollbars` | `"vertical" \| "horizontal" \| "both"` | `"vertical"` | Which scrollbars are rendered. `"both"` adds the corner where they meet |
| `size` | `"lg" \| "md" \| "sm" \| "xs"` | `"md"` | The scrollbars' thickness: `3` / `2.5` / `2` / `1.5` (`w-*` when vertical, `h-*` when horizontal) |
| `keepScrollbarsMounted` | `boolean` | `false` | Keeps the scrollbars in the DOM when their axis doesn't overflow. Otherwise they are only rendered while it does |
| `overflowEdgeThreshold` | `number \| { xStart?, xEnd?, yStart?, yEnd? }` | `0` | How many pixels must be scrolled past an edge before its `data-overflow-*` attribute is set |
| `viewportRef` | `Ref<HTMLDivElement>` | | A ref to the viewport, the element that scrolls (e.g. to call `scrollTo`). The root doesn't scroll |
| `viewportClassName` | `string` | | Classes for the viewport `<div>` (default `min-h-0 w-full flex-auto overscroll-contain`) |
| `renderViewport` | `RenderProp<"div", ScrollAreaState>` | | Render another element for the viewport |
| `contentClassName` | `string` | | Classes for the content `<div>` inside the viewport. It is at least as wide as its content, so wide content overflows horizontally |
| `renderContent` | `RenderProp<"div", ScrollAreaState>` | | Render another element for the content |
| `scrollbarClassName` | `string` | | Classes for every scrollbar `<div>` (default `flex`, `flex-col` when vertical, and the `size` thickness). Base UI positions it along its edge. Tell the scrollbars apart with `data-[orientation=…]:` variants |
| `renderScrollbar` | `RenderProp<"div", ScrollbarState>` | | Render another element for the scrollbars |
| `thumbClassName` | `string` | | Classes for every thumb `<div>`, the draggable part (default `rounded-full`). It stretches across the scrollbar, and Base UI sets its length inline |
| `renderThumb` | `RenderProp<"div", ScrollAreaThumbState>` | | Render another element for the thumbs |
| `cornerClassName` | `string` | | Classes for the corner `<div>` where the scrollbars meet. Base UI positions and sizes it. It is `aria-hidden` and only rendered with `scrollbars="both"` while both scrollbars are shown |
| `renderCorner` | `RenderProp<"div">` | | Render another element for the corner |
| `className` | `string` | | Classes for the root `<div>` (default `relative flex flex-col overflow-hidden`) |
| `render` | `RenderProp<"div", ScrollAreaState>` | | Render another element for the root |
| …rest | | | `<div>` props for the root |

## Styling with state

The scrollbars are always visible by default. To show them only while the pointer is over the area or while it scrolls:

```tsx
<BaseScrollArea
  scrollbarClassName="opacity-0 transition-opacity data-hovering:opacity-100 data-scrolling:opacity-100"
  …
/>
```

The root knows which edges have hidden content, so it can fade them:

```tsx
<BaseScrollArea
  className="h-64 after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-8
    after:bg-linear-to-t after:from-white after:opacity-0 data-overflow-y-end:after:opacity-100"
  …
/>
```

## Parts

For a layout the props don't cover, e.g. a different thumb per scrollbar or a thin thumb in a wider scrollbar, build it from the parts. Dot notation works in server components too; function props still need a client component.

```tsx
<BaseScrollArea.Root className="h-64">
  <BaseScrollArea.Viewport>
    <BaseScrollArea.Content className="p-3">{longContent}</BaseScrollArea.Content>
  </BaseScrollArea.Viewport>
  <BaseScrollArea.Scrollbar className="items-center py-1">
    <BaseScrollArea.Thumb className="w-1 bg-neutral-400" />
  </BaseScrollArea.Scrollbar>
</BaseScrollArea.Root>
```

| Part | Renders | Props |
|------|---------|-------|
| `BaseScrollArea.Root` | `<div>` | `overflowEdgeThreshold`, `className`, `render` |
| `BaseScrollArea.Viewport` | `<div>` | `ref`, `className`, `render` |
| `BaseScrollArea.Content` | `<div>` | `className`, `render` |
| `BaseScrollArea.Scrollbar` | `<div>` | `orientation` (`"vertical"`), `size` (`"md"`), `keepMounted`, `className`, `render` |
| `BaseScrollArea.Thumb` | `<div>` | `className`, `render` |
| `BaseScrollArea.Corner` | `<div>` | `className`, `render` |

## State

Render functions of the root, viewport and content get `ScrollAreaState`. The scrollbars get `ScrollbarState` (`ScrollAreaState` plus `hovering` and `orientation`), and the thumbs get `ScrollAreaThumbState` (`scrolling` and `orientation`). The parts carry the matching data attributes:

| Attribute | On | When |
|-----------|----|------|
| `data-scrolling` | every part but the corner | The user is scrolling |
| `data-has-overflow-x` / `data-has-overflow-y` | root, viewport, content, scrollbar | The content is wider / taller than the viewport |
| `data-overflow-x-start` / `data-overflow-x-end` | root, viewport, content, scrollbar | There is content hidden past the inline start / end edge |
| `data-overflow-y-start` / `data-overflow-y-end` | root, viewport, content, scrollbar | There is content hidden past the top / bottom edge |
| `data-hovering` | scrollbar | The pointer is over the scroll area |
| `data-orientation` | scrollbar, thumb | `"vertical"` or `"horizontal"` |

## CSS variables

| Variable | On | Value |
|----------|----|-------|
| `--scroll-area-overflow-x-start` / `-x-end` / `-y-start` / `-y-end` | viewport | The distance to that edge in pixels, e.g. to scale an edge fade |
| `--scroll-area-thumb-height` / `--scroll-area-thumb-width` | scrollbar | The thumb's length, vertical / horizontal |
| `--scroll-area-corner-height` / `--scroll-area-corner-width` | root | The corner's size |
