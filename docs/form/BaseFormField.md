# `BaseFormField`

Import from `@omer-x/tailwind-ui-kit/form`. See the [README](../../README.md) for setup, theming and the other components.

A Base UI [`Field`](https://base-ui.com/react/components/field) made of a label, a control and error messages. It is built on [`BaseField`](BaseField.md): use those parts for anything else, such as a description, a label beside its control or several items. It reads native validation constraints (`required`, `minLength`, `max`, …) from a Zod schema, and the form checks them in the browser before the action runs: an invalid field blocks the submit and shows its error (`valueMissing`, `tooShort`, …) through `formatMessage`.

| Prop | Type | Description |
|------|------|-------------|
| `name` | `string` | Field name. It also links the server errors in `fieldErrors[name]` |
| `schema` | `ZodType` | Source of the HTML constraints applied to the control. Can't be passed from a server component: use `constraints` there |
| `constraints` | `FieldConstraints` | The HTML constraints, read from a schema with `getFieldConstraints`. Pass either `schema` or `constraints` |
| `label` | `string` | Label text. No label is rendered when omitted |
| `control` | `RenderProp<"input", FieldState>` | The input to render, as Base UI's `Field.Control` (so it gets `aria-invalid`, `data-invalid`, … and is validated). Defaults to a plain `<input>`. Pass your themed input here |
| `children` | `ReactNode \| ((constraints: FieldConstraints) => ReactNode)` | Renders a control that isn't a single `<input>` (e.g. [`BaseAutocomplete`](../form/BaseAutocomplete.md)) instead of `control`. As a function, it gets the field's constraints (`required`, `minLength`, …); pass on the ones the control supports. In a server component, pass the element instead (see below). The control takes the field's `name` by itself |
| `renderLabel` | `RenderProp<"label", FieldState>` | Style the label |
| `nativeLabel` | `boolean` | Whether `renderLabel` renders a native `<label>`. Set to `false` when it renders another element, e.g. a `<div>` for a control a `<label>` can't point at (`BaseSlider`, `BaseRadioGroup`). Defaults to `true` |
| `renderErrors` | `RenderProp<"div", FieldState>` | Style client-side and server-side error messages. Each error is its own element |
| `className` | `string` | Classes for the field root (a flex column by default) |

`control` must be a single `<input>`. Every JSX element has the same type, so TypeScript can't reject a select or a switch there; it breaks at runtime. Put other controls in `children`.

Error texts come from `BaseForm`'s `formatMessage`. Render functions get `FieldState`: `{ disabled, touched, dirty, valid, filled, focused }` (`valid` is `null` until the field is validated).

```tsx
<BaseFormField
  name="username"
  label="Username"
  schema={z.string().min(3).max(20)}
  control={<Input />}
  renderErrors={<p className="text-sm text-red-600" />}
/>
```

**One schema for the server and the client.** Define one Zod object schema per form. Use it to validate in the server action, and pass its fields to `BaseFormField`. The browser checks then always match the server rules:

```ts
// src/schemas/user.ts
import { z } from "zod";

export const UserSchema = z.object({
  username: z.string().min(3).max(20),
  email: z.email(),
});
```

```tsx
<BaseFormField name="username" label="Username" schema={UserSchema.shape.username} control={<Input />} />
<BaseFormField name="email" label="Email" schema={UserSchema.shape.email} control={<Input type="email" />} />
```

**In a server component.** A Zod schema is a class instance, and React can't pass one to a client component. Read its constraints with `getFieldConstraints` on the server and pass the plain object as `constraints`:

```tsx
// app/users/new/page.tsx (a server component)
import { BaseForm, BaseFormField, getFieldConstraints } from "@omer-x/tailwind-ui-kit/form";

<BaseForm action={createUser}>
  <BaseFormField
    name="username"
    label="Username"
    constraints={getFieldConstraints(UserSchema.shape.username)}
    control={<Input />}
  />
</BaseForm>
```

`children` as a function can't be passed from a server component either. There, you already have the constraints, so pass the control as an element and give it the ones it supports:

```tsx
const constraints = getFieldConstraints(ProductSchema.shape.stock);

<BaseFormField name="stock" label="Stock" constraints={constraints}>
  <NumberField min={Number(constraints.min)} required={constraints.required} />
</BaseFormField>
```

Function props of the control itself (`itemToStringLabel`, an `onValueChange`, …) can't cross either: put that field in your own `"use client"` component.

**A themed field that works on both sides.** Your app's field wrapper can keep taking `schema` and a `children` function. Leave out `"use client"`, and read the constraints and call the function inside it: neither crosses into a client component, so the same wrapper works in server and client components.

```tsx
// src/components/FormField.tsx (no "use client")
import { BaseFormField, type FieldConstraints, getFieldConstraints } from "@omer-x/tailwind-ui-kit/form";
import type { ComponentProps, ReactNode } from "react";
import type { ZodType } from "zod";

type FormFieldProps = Omit<ComponentProps<typeof BaseFormField>, "schema" | "constraints" | "children"> & {
  schema: ZodType,
  children?: ReactNode | ((constraints: FieldConstraints) => ReactNode),
};

const FormField = ({ schema, children, ...props }: FormFieldProps) => {
  const constraints = getFieldConstraints(schema);
  return (
    <BaseFormField {...props} constraints={constraints} renderErrors={<p className="text-sm text-red-600" />}>
      {typeof children === "function" ? children(constraints) : children}
    </BaseFormField>
  );
};

export default FormField;
```

```tsx
// in a server or a client component
<FormField name="stock" label="Stock" schema={ProductSchema.shape.stock}>
  {constraints => <NumberField min={Number(constraints.min)} required={constraints.required} />}
</FormField>
```

The browser can check only the rules that map to HTML attributes (`required`, `minLength`, `maxLength`, `min`, `max`, …). Refinements, transforms, cross-field rules and async checks such as "username taken" only run on the server, and come back as `fieldErrors`. Users can also bypass browser checks, so **the server action must always validate the full schema**. The client constraints only give earlier feedback.
