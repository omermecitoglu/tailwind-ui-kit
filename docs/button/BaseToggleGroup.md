# `BaseToggleGroup`

Import from `@omer-x/tailwind-ui-kit/button`. See the [README](../../README.md) for setup, theming and the other components.

A Base UI [`Toggle Group`](https://base-ui.com/react/components/toggle-group): shared state for the `BaseToggle`s inside it. Give every toggle a `value`. By default pressing one releases the others; arrow keys move focus between them.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` | `readonly string[]` | | The `value`s of the pressed toggles, when controlled |
| `defaultValue` | `readonly string[]` | | The `value`s of the toggles pressed at first |
| `onValueChange` | `(value: string[], event: Event) => void` | | Called with the pressed `value`s and the DOM event that changed them |
| `multiple` | `boolean` | `false` | Lets several toggles be pressed at once |
| `disabled` | `boolean` | `false` | Disables every toggle in the group |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | Arrow-key direction, and the layout direction |
| `loopFocus` | `boolean` | `true` | Moves focus from the last toggle back to the first with the arrow keys |
| `className` | `string` | | Classes for the group `<div>` (default `flex`, `flex-col` when vertical) |
| `render` | `RenderProp<"div", ToggleGroupState>` | | Render another element for the group |
| …rest | `<div>` props | | Name the group with `aria-label` or `aria-labelledby` |

Render functions get `ToggleGroupState`: `{ disabled, multiple, orientation }`. The group has `role="group"` and sets `data-orientation`, `data-disabled` and `data-multiple`. Each toggle keeps its own `data-pressed` / `data-disabled`.

```tsx
<BaseToggleGroup aria-label="Text alignment" defaultValue={["left"]} className="gap-1">
  <Toggle value="left">Left</Toggle>
  <Toggle value="center">Center</Toggle>
  <Toggle value="right">Right</Toggle>
</BaseToggleGroup>
```
