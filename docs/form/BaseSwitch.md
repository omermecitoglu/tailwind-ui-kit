# `BaseSwitch`

Import from `@omer-x/tailwind-ui-kit/form`. See the [README](../../README.md) for setup, theming and the other components.

A Base UI [`Switch`](https://base-ui.com/react/components/switch) with its label. It submits `"true"` / `"false"` by default, so its value always appears in form data.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `label` | `ReactNode` | | Text next to the switch (required) |
| `labelClassName` | `string` | | Classes for the `<label>` around the switch and its text (default `flex items-center gap-2 text-sm font-normal`) |
| `renderThumb` | `RenderProp<"span", SwitchState>` | | Style the thumb |
| `value` | `string` | `"true"` | Submitted when checked |
| `uncheckedValue` | `string` | `"false"` | Submitted when unchecked |
| `onCheckedChange` | `(checked: boolean, event: Event) => void` | | Called with the new state and the DOM event that changed it |
| `render` | `RenderProp<"span", SwitchState>` | | Render another element for the track |
| …rest | | | `name`, `checked`, `defaultChecked`, `disabled`, `readOnly`, `required`, `form`, `inputRef`, `nativeButton`, and `<span>` props |

Render functions get `SwitchState`: `{ checked, disabled, readOnly, required }`.

```tsx
<BaseSwitch
  name="active"
  label="Active"
  className="rounded-full bg-neutral-300 data-checked:bg-blue-600"
  renderThumb={<span className="rounded-full bg-white" />}
/>
```
