# `useRender`

Import from `@omer-x/tailwind-ui-kit/utils`. See the [README](../../README.md) for setup, theming and the other components.

Renders an element that can be replaced through a `render` prop, with your props merged into it.

| Option | Type | Description |
|--------|------|-------------|
| `defaultTagName` | `keyof JSX.IntrinsicElements` | The element rendered when `render` is missing |
| `render` | `RenderProp<Tag, State>` | The `render` prop of your component |
| `props` | props of `Tag` | Merged into the rendered element |
| `state` | `State` | Passed to a `render` function, and set as data attributes (`{ active: true }` becomes `data-active`) |

```tsx
import { type RenderProp, useRender } from "@omer-x/tailwind-ui-kit/utils";

type BadgeProps = ComponentProps<"span"> & {
  render?: RenderProp<"span">,
};

const Badge = ({ render, className, ...props }: BadgeProps) => useRender({
  defaultTagName: "span",
  render,
  props: { ...props, className: cn("rounded px-2 text-xs", className) },
});
```
