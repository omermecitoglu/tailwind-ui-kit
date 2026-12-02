# `useFieldConstraints`

Import from `@omer-x/tailwind-ui-kit/form`. See the [README](../../README.md) for setup, theming and the other components.

Returns the native constraints read from the surrounding [`BaseField`](BaseField.md)'s Zod schema, as `FieldConstraints`: `{ type, required, minLength, maxLength, min, max }` (each optional). Use it in a control that isn't a single `<input>` and pass on the ones the control supports. It returns `{}` outside a field, so the same control also works on its own.

```tsx
const VolumeSlider = () => {
  const { min, max } = useFieldConstraints();
  // `min` / `max` are typed as input attributes (`number | string`)
  return <BaseSlider.Root min={Number(min)} max={Number(max)} />;
};
```

`BaseField.Control` and `BaseFormField`'s `children` function get the same constraints without it.
