# `BaseToolbar`

Import from `@omer-x/tailwind-ui-kit/layout`. See the [README](../../README.md) for setup, theming and the other components.

A Base UI [`Toolbar`](https://base-ui.com/react/components/toolbar): a row (or column) of buttons, links and inputs with one tab stop. The arrow keys move focus between the items, and disabled items stay reachable. It has no colors: style each part with `className`.

```tsx
import { BaseToolbar } from "@omer-x/tailwind-ui-kit/layout";

<BaseToolbar.Root aria-label="Formatting" className="rounded border border-neutral-300 p-1">
  <BaseToolbar.Group aria-label="Alignment">
    <BaseToolbar.Button size="sm" className="hover:bg-neutral-200">Left</BaseToolbar.Button>
    <BaseToolbar.Button size="sm" className="hover:bg-neutral-200">Center</BaseToolbar.Button>
  </BaseToolbar.Group>
  <BaseToolbar.Separator className="mx-1 bg-neutral-300" />
  <BaseToolbar.Input size="sm" aria-label="Font size" defaultValue="14" className="w-20 border border-neutral-300" />
  <BaseToolbar.Separator className="mx-1 bg-neutral-300" />
  <BaseToolbar.Link href="/help" render={<NextLink href="/help" />}>Help</BaseToolbar.Link>
</BaseToolbar.Root>
```

## `BaseToolbar` (root)

Renders a `<div>` with `role="toolbar"`, laid out as a flex row (`flex-row items-center gap-1`) or column (`flex-col items-stretch gap-1`). Give it an `aria-label`.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | The layout, and the arrow keys that move focus (left/right or up/down) |
| `disabled` | `boolean` | `false` | Disables every item |
| `loopFocus` | `boolean` | `true` | Moves focus to the other end when the arrow keys reach an end |
| `render` | `RenderProp<"div", ToolbarState>` | | The state is `{ disabled, orientation }` |

Data attributes: `data-orientation`, `data-disabled`.

## `BaseToolbar.Button`

A [`BaseButton`](../button/BaseButton.md) that joins the toolbar's keyboard navigation. It takes every `BaseButton` prop (`size`, `pending`, `spinner`, `iconOnly`, `render`, `nativeButton`, …). Unlike `BaseButton`, `focusableWhenDisabled` defaults to `true`, so disabled buttons stay in the arrow-key order.

Data attributes: `BaseButton`'s (`data-disabled`, `data-pending`, `data-icon-only`), plus `data-orientation` and `data-focusable`.

## `BaseToolbar.Link`

Renders an `<a>` (`inline-flex items-center` with a focus outline) that joins the keyboard navigation. Use `render` for router links: `render={<NextLink href="/docs" />}`.

| Prop | Type | Description |
|------|------|-------------|
| `render` | `RenderProp<"a", ToolbarLinkState>` | The state is `{ orientation }` |

Data attributes: `data-orientation`.

## `BaseToolbar.Input`

Renders an `<input>` with [`BaseInput`](../form/BaseInput.md)'s sizes. The arrow keys move the caret inside it and leave it from its start or end.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `size` | `"lg" \| "md" \| "sm" \| "xs"` | `"md"` | The same sizes as `BaseInput` |
| `disabled` | `boolean` | `false` | |
| `focusableWhenDisabled` | `boolean` | `true` | Keeps a disabled input in the arrow-key order |
| `render` | `RenderProp<"input", ToolbarItemState>` | | The state is `{ disabled, orientation, focusable }` |

Data attributes: `data-orientation`, `data-disabled`, `data-focusable`.

## `BaseToolbar.Group`

Renders a `<div>` with `role="group"` that lays out its items along the toolbar's orientation (`flex gap-1`). Give it an `aria-label`.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `disabled` | `boolean` | `false` | Disables every item in the group |
| `render` | `RenderProp<"div", ToolbarState>` | | |

Data attributes: `data-orientation`, `data-disabled`.

## `BaseToolbar.Separator`

A `1px` line like [`BaseSeparator`](BaseSeparator.md). It has no color: give it one with `className`.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `orientation` | `"horizontal" \| "vertical"` | the opposite of the toolbar's | A horizontal toolbar gets vertical lines (`w-px self-stretch`), a vertical one horizontal lines (`h-px w-full`) |
| `render` | `RenderProp<"div", SeparatorState>` | | |

Data attributes: `data-orientation`.
