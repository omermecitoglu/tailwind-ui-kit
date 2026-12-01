# `BaseRadioGroup`

Import from `@omer-x/tailwind-ui-kit/form`. See the [README](../../README.md) for setup, theming and the other components.

A Base UI [`Radio Group`](https://base-ui.com/react/components/radio-group): shared state for the `BaseRadio`s inside it. Only one radio is selected at a time, and its `value` is submitted under the group's `name`. Arrow keys move the selection.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `name` | `string` | | Submitted name of the group |
| `value` | `string` | | The `value` of the selected radio, when controlled |
| `defaultValue` | `string` | | The `value` of the radio selected at first |
| `onValueChange` | `(value: string, event: Event) => void` | | Called with the selected `value` and the DOM event that changed it |
| `disabled` | `boolean` | | Disables every radio in the group |
| `readOnly` | `boolean` | | Keeps the selection from changing |
| `required` | `boolean` | | A radio must be selected before the form submits |
| `form` | `string` | | The `id` of a `<form>` to submit with, when the group isn't inside it |
| `inputRef` | `Ref<HTMLInputElement>` | | The hidden `<input>` of the selected (or first enabled) radio |
| `className` | `string` | | Classes for the group `<div>` (default `flex flex-col gap-2`) |
| `render` | `RenderProp<"div", RadioGroupState>` | | Render another element for the group |
| …rest | | | `<div>` props. Give the group an accessible name with `aria-label` or `aria-labelledby` (inside `BaseFormField`, its `label` names the group) |

Render functions get `RadioGroupState`: `{ disabled, readOnly, required }`. The group sets `data-disabled`, `data-readonly` and `data-required`.

Inside `BaseForm`, use it alone with a `name`, or in `BaseFormField`'s `children` to get the field's name, label, `required` from the schema and server errors. With `onlyDirty`, give it a string default (`defaultValues={{ plan: "free" }}`). It is sent only when the selection differs from it.

```tsx
<BaseFormField name="plan" label="Plan" schema={Schema.shape.plan}>
  {constraints => (
    <BaseRadioGroup required={constraints.required} defaultValue="free">
      <BaseRadio value="free" label="Free" />
      <BaseRadio value="pro" label="Pro" />
    </BaseRadioGroup>
  )}
</BaseFormField>
```
