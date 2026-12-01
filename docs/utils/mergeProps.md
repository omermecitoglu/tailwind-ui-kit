# `mergeProps`

Import from `@omer-x/tailwind-ui-kit/utils`. See the [README](../../README.md) for setup, theming and the other components.

Merges props for one element, later ones winning. Event handlers are all called (later ones first), `className`s are joined and `style`s are merged. `ref` is not merged.

```tsx
useRender({ defaultTagName: "div", render, props: mergeProps<"div">({ className: "p-4", onClick: track }, props) });
```
