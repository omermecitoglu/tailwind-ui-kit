# `BaseRadio`

Import from `@omer-x/tailwind-ui-kit/form`. See the [README](../../README.md) for setup, theming and the other components.

A Base UI [`Radio`](https://base-ui.com/react/components/radio-group) with its label, for use inside `BaseRadioGroup`.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `label` | `ReactNode` | | Text next to the radio (required) |
| `value` | `string` | | Submitted under the group's `name` when selected (required) |
| `labelClassName` | `string` | | Classes for the `<label>` around the radio and its text (default `flex items-center gap-2 text-sm font-normal` and a pointer cursor while enabled) |
| `icon` | `ReactNode` | | Shown inside the radio when selected, e.g. a dot (`<span className="size-1.5 rounded-full bg-white" />`). The kit bundles none |
| `renderIndicator` | `RenderProp<"span", RadioState>` | | Style the indicator that holds the icon |
| `keepIndicatorMounted` | `boolean` | `false` | Keep the indicator in the DOM when not selected (e.g. to animate it out) |
| `className` | `string` | | Classes for the radio (default is a `size-4` `rounded-full` box with a focus ring offset) |
| `render` | `RenderProp<"span", RadioState>` | | Render another element for the radio |
| …rest | | | `disabled`, `readOnly`, `required`, `inputRef`, `nativeButton`, and `<span>` props |

Render functions get `RadioState`: `{ checked, disabled, readOnly, required }`. The radio and the indicator set `data-checked` / `data-unchecked`, `data-disabled`, `data-readonly` and `data-required`. The indicator also sets `data-starting-style` / `data-ending-style` while it enters and leaves. The `<label>` sets `data-disabled` when the radio itself is `disabled`.

```tsx
<BaseRadio
  value="pro"
  label="Pro"
  className="border border-neutral-400 data-checked:border-blue-600 data-checked:bg-blue-600"
  icon={<span className="size-1.5 rounded-full bg-white" />}
/>
```
