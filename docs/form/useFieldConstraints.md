# `useFieldConstraints`

Import from `@omer-x/tailwind-ui-kit/form`. See the [README](../../README.md) for setup, theming and the other components.

Returns the native constraints of the surrounding [`BaseField`](BaseField.md), read from its `schema` or given as its `constraints`, as `FieldConstraints`: `{ type, required, minLength, maxLength, min, max }` (each optional). Use it in a control that isn't a single `<input>` and pass on the ones the control supports. It returns `{}` outside a field, so the same control also works on its own.

```tsx
const VolumeSlider = () => {
  const { min, max } = useFieldConstraints();
  // `min` / `max` are typed as input attributes (`number | string`)
  return <BaseSlider.Root min={Number(min)} max={Number(max)} />;
};
```

`BaseField.Control` and `BaseFormField`'s `children` function get the same constraints without it.

## `getFieldConstraints`

`getFieldConstraints(schema)` reads the same constraints from a Zod schema. It is a plain function, so it also runs in server components: pass its result to a field's `constraints`, since the schema itself can't be passed to a client component.

```tsx
const constraints = getFieldConstraints(UserSchema.shape.username);
// { type: "text", required: true, minLength: 3, maxLength: 20 }
```
