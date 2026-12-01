# `BaseSeparator`

Import from `@omer-x/tailwind-ui-kit/layout`. See the [README](../../README.md) for setup, theming and the other components.

A Base UI [`Separator`](https://base-ui.com/react/components/separator): a `1px` line between blocks that screen readers announce. Renders a `<div>` with `role="separator"`, `aria-orientation` and `data-orientation`. It has no color: give it one with `className`.

```tsx
import { BaseSeparator } from "@omer-x/tailwind-ui-kit/layout";

<BaseSeparator className="bg-neutral-300" />

<nav className="flex items-center gap-3">
  <a href="/">Home</a>
  <BaseSeparator orientation="vertical" className="h-4 bg-neutral-300" />
  <a href="/pricing">Pricing</a>
</nav>
```

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | Horizontal: `h-px w-full`. Vertical: `w-px self-stretch` (the height of its flex row; set a height with `className` otherwise) |
| `render` | `RenderProp<"div", SeparatorState>` | | The state is `{ orientation }`. E.g. `render={<hr />}` (add `border-0`: Tailwind's preflight gives `<hr>` a top border) |

Style each orientation with `data-[orientation=vertical]:…`.
