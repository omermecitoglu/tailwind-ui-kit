# `BaseSwitch`

Import from `@omer-x/tailwind-ui-kit/form`. See the [README](../../README.md) for setup, theming and the other components.

A Base UI [`Switch`](https://base-ui.com/react/components/switch) with its label. It submits `"true"` / `"false"` by default, so its value always appears in form data.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `label` | `ReactNode` | | Text next to the switch (required) |
| `size` | `"lg" \| "md" \| "sm" \| "xs"` | `"md"` | Track and thumb size (track 44×24, 36×20, 28×16, 24×14; thumb 18, 14, 12, 10) |
| `labelClassName` | `string` | | Classes for the `<label>` around the switch and its text (default `flex items-center gap-2 text-sm font-normal` and a pointer cursor while enabled) |
| `renderThumb` | `RenderProp<"span", SwitchState>` | | Style the thumb |
| `value` | `string` | `"true"` | Submitted when checked |
| `uncheckedValue` | `string` | `"false"` | Submitted when unchecked |
| `onCheckedChange` | `(checked: boolean, event: Event) => void` | | Called with the new state and the DOM event that changed it |
| `render` | `RenderProp<"span", SwitchState>` | | Render another element for the track |
| …rest | | | `name`, `checked`, `defaultChecked`, `disabled`, `readOnly`, `required`, `form`, `inputRef`, `nativeButton`, and `<span>` props |

The checked thumb's travel is calculated from the track: it is a size container (`@container`), and the thumb moves by its inner width minus the thumb's own width. A border or padding on the track, or a thumb resized through `renderThumb`, still ends flush with the inner edge. In right-to-left layouts the thumb moves the other way.

Render functions get `SwitchState`: `{ checked, disabled, readOnly, required }`.

```tsx
<BaseSwitch
  name="active"
  label="Active"
  className="rounded-full bg-neutral-300 data-checked:bg-blue-600"
  renderThumb={<span className="rounded-full bg-white" />}
/>
```
