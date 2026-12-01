# `BaseCheckboxGroup`

Import from `@omer-x/tailwind-ui-kit/form`. See the [README](../../README.md) for setup, theming and the other components.

A Base UI [`Checkbox Group`](https://base-ui.com/react/components/checkbox-group): shared state for the checkboxes inside it. Its `name` is passed to every checkbox in the group, and each checked box submits its own `value` under that name, so the server reads them all with `formData.getAll(name)`. Checkboxes in a group never submit an unchecked value.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `name` | `string` | | Submitted name of every checkbox in the group |
| `value` | `string[]` | | The `value`s of the checked boxes, when controlled |
| `defaultValue` | `string[]` | | The `value`s of the boxes checked at first |
| `onValueChange` | `(value: string[], event: Event) => void` | | Called with the new checked `value`s and the DOM event that changed it |
| `allValues` | `string[]` | | Every child `value`. Needed by a `BaseCheckbox` with `parent` ("select all") |
| `disabled` | `boolean` | | Disables every checkbox in the group |
| `className` | `string` | | Classes for the group `<div>` (default `flex flex-col gap-2`) |
| `render` | `RenderProp<"div", CheckboxGroupState>` | | Render another element for the group |
| …rest | | | `<div>` props. Give the group an accessible name with `aria-label` or `aria-labelledby` |

Render functions get `CheckboxGroupState`: `{ disabled }`. The group sets `data-disabled` when disabled.

With `BaseForm`'s `onlyDirty`, give the group an array default (`defaultValues={{ channels: ["email"] }}`). It is sent only when the set of checked values changed, and as an empty value when everything was unchecked.

```tsx
<BaseCheckboxGroup name="channels" aria-label="Channels" defaultValue={["email"]}>
  <BaseCheckbox value="email" label="Email" />
  <BaseCheckbox value="sms" label="SMS" />
</BaseCheckboxGroup>
```
