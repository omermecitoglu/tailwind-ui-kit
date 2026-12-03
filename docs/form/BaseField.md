# `BaseField`

Import from `@omer-x/tailwind-ui-kit/form`. See the [README](../../README.md) for setup, theming and the other components.

A Base UI [`Field`](https://base-ui.com/react/components/field) built from parts that you arrange in any order: a label, a description, the control, error messages, items of a group control and a validity readout. The Zod `schema` is set once on the root: `BaseField.Control` gets its native constraints (`required`, `minLength`, `max`, …) from it, and the form checks them in the browser before the action runs. For the common label → input → errors field, use [`BaseFormField`](BaseFormField.md), which is built on these parts.

```tsx
<BaseField.Root name="password" schema={AccountSchema.shape.password}>
  <BaseField.Label>Password</BaseField.Label>
  <BaseField.Control type="password" render={<Input />} />
  <BaseField.Description>At least 8 characters</BaseField.Description>
  <BaseField.Errors className="text-sm text-red-600" />
</BaseField.Root>
```

Use one Zod object schema per form as the single source of truth. See "One schema for the server and the client" in [`BaseFormField`](BaseFormField.md).

Every part takes `className`, and every part that renders an element takes `render` (`RenderProp<Tag, FieldState>`). Render functions get `FieldState`: `{ disabled, touched, dirty, valid, filled, focused }` (`valid` is `null` until the field is validated). The same states are set as data attributes on the root, label, description, item and control: `data-disabled`, `data-touched`, `data-dirty`, `data-valid` / `data-invalid`, `data-filled` and `data-focused`.

## `BaseField` (root)

Renders a `<div>`, a flex column by default. It takes the `<div>`'s props, plus:

| Prop | Type | Description |
|------|------|-------------|
| `name` | `string` | Field name. It also links the server errors in `fieldErrors[name]` |
| `schema` | `ZodType` | Source of the HTML constraints for `BaseField.Control` and `useFieldConstraints`. Can't be passed from a server component: use `constraints` there |
| `constraints` | `FieldConstraints` | The HTML constraints, read from a schema with `getFieldConstraints`. Pass either `schema` or `constraints`. See "In a server component" in [`BaseFormField`](BaseFormField.md) |
| `disabled` | `boolean` | Disables the control |
| `validationMode` | `"onSubmit" \| "onBlur" \| "onChange"` | When the field validates itself. It is always validated on submit. Defaults to `"onSubmit"` |
| `validationDebounceTime` | `number` | With `"onChange"`, waits this many milliseconds after the last change |
| `render` | `RenderProp<"div", FieldState>` | Replace the root element |

## `BaseField.Label`

Renders a `<label>` that names the control. Takes the `<label>`'s props, plus `render` and `nativeLabel`. Set `nativeLabel={false}` with a `render` that renders another element, e.g. `<div />` for a control a `<label>` can't point at (`BaseSlider`, `BaseRadioGroup`, `BaseCheckboxGroup`). The control is still named by it.

## `BaseField.Control`

The field's `<input>`. It takes the field's `name` and the schema's constraints. Props you pass win over the constraints. It is validated by the form, and gets `aria-invalid`, `aria-describedby` and the state data attributes. Pass your themed input as `render`:

```tsx
<BaseField.Control render={<BaseInput className="data-invalid:border-red-500" />} />
```

A `BaseInput` (or any element) only gets the field's state when it's rendered through `BaseField.Control`, not when it's placed in the field directly.

## Other controls

Controls that aren't a single `<input>` (`BaseSelect`, `BaseCombobox`, `BaseAutocomplete`, `BaseSlider`, `BaseNumberField`, `BaseOTPField`, `BaseCheckboxGroup`, `BaseRadioGroup`) go directly inside `BaseField`, in place of `BaseField.Control`. They take the field's name, label, description and server errors by themselves. To use the schema's constraints, read them with [`useFieldConstraints`](useFieldConstraints.md) and pass on the ones the control supports:

```tsx
const VolumeSlider = () => {
  const { min, max } = useFieldConstraints();
  return <BaseSlider.Root min={Number(min)} max={Number(max)} />;
};

<BaseField.Root name="volume" schema={AccountSchema.shape.volume}>
  <BaseField.Label nativeLabel={false} render={<div />}>Volume</BaseField.Label>
  <VolumeSlider />
  <BaseField.Errors />
</BaseField.Root>
```

## `BaseField.Description`

Renders a `<p>` with help text. The control is described by it (`aria-describedby`). Takes the `<p>`'s props, plus `render`.

## `BaseField.Errors`

The field's error messages: the browser's validity errors (`valueMissing`, `tooShort`, …) and the server's `fieldErrors[name]`, all passed through `BaseForm`'s `formatMessage`. Each error is its own element. `className` goes on each one, and `render` (`RenderProp<"div", FieldState>`) replaces it.

## `BaseField.Item`

Wraps one item of a group control, so the descriptions inside it describe that item only. Renders a `<div>`. Takes the `<div>`'s props, plus `render` and `disabled` (the field's own `disabled` wins). `BaseRadio` already renders its own item.

```tsx
<BaseField.Root name="topics" schema={AccountSchema.shape.topics}>
  <BaseField.Label nativeLabel={false} render={<div />}>Topics</BaseField.Label>
  <BaseCheckboxGroup>
    <BaseField.Item>
      <BaseCheckbox label="News" value="news" />
      <BaseField.Description>Once a week</BaseField.Description>
    </BaseField.Item>
  </BaseCheckboxGroup>
</BaseField.Root>
```

## `BaseField.Validity`

Renders its `children` function with the field's validity, and no element of its own. The function gets `FieldValidityState`: `{ validity, error, errors, value, initialValue }`, where `validity` holds the control's `ValidityState` flags (`valueMissing`, `tooShort`, …, and `valid`, `null` until validated).

```tsx
<BaseField.Validity>
  {({ validity }) => validity.valid && <CheckIcon />}
</BaseField.Validity>
```
