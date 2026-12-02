# `BaseDateTimePicker`

Import from `@omer-x/tailwind-ui-kit/form`. See the [README](../../README.md) for setup, theming and the other components.

A date and time input that **shows the browser's local time and submits an ISO 8601 instant in UTC**. It renders two inputs:

- a hidden `<input>` that carries the `name` and the ISO value (`2026-11-30T11:00:00.000Z`). It's the only one submitted, so the form sends one value per name.
- a visible `<input type="datetime-local">`, a Base UI field control with no name. It takes the field's label, `aria-*`, state data attributes and validation, and is sized like `BaseInput`.

Values in and out are ISO strings, never `Date` objects. Give it `toISOString()` of a `Date` you have.

```tsx
import { BaseDateTimePicker } from "@omer-x/tailwind-ui-kit/form";

<BaseDateTimePicker name="startsAt" defaultValue={product.startsAt} className="border border-neutral-300" />
```

Inside a form, put it in `BaseFormField`'s `children` (or directly in `BaseField`). It takes the field's `name`, label and server errors:

```tsx
const EventSchema = z.object({ startsAt: z.iso.datetime() });

<BaseFormField name="startsAt" label="Starts at" schema={EventSchema.shape.startsAt}>
  {() => <BaseDateTimePicker defaultValue={event.startsAt} required />}
</BaseFormField>
```

The schema validates the ISO value, which is what the action receives. The visible input takes only `required` from it (no `min` / `max`). `zod-to-form-constraints` doesn't derive `required` from `z.iso.datetime()` yet (#119), so pass it yourself for now.

An empty picker submits `""`. For an optional date, accept it in the schema: `z.iso.datetime().or(z.literal("")).optional()`, or turn it into `undefined` with `z.preprocess`.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` / `defaultValue` | `string \| null` | | The value as an ISO 8601 instant, controlled / uncontrolled. `null` is empty |
| `onValueChange` | `(value, event) => void` | | Called with the new ISO value in UTC (`null` when the input is empty or incomplete) and the DOM event |
| `name`, `form` | `string` | | Form props of the hidden input. Inside `BaseField` / `BaseFormField`, the field's `name` is used |
| `required`, `disabled`, `readOnly` | `boolean` | | A disabled picker submits nothing |
| `step` | `number` | `60` | Seconds between valid times. Use `1` to pick seconds |
| `size` | `"lg" \| "md" \| "sm" \| "xs"` | `"md"` | `BaseInput`'s sizes |
| `className` | `string` | | Classes for the visible input |
| `render` | `RenderProp<"input", FieldState>` | | Replace the visible input, e.g. with your themed `BaseInput` |
| …rest | | | `<input>` props for the visible input |

**Server rendering.** The server doesn't know the browser's time zone, so the visible input renders empty on the server and fills in when the page hydrates. That avoids a hydration mismatch. The hidden input has the ISO value from the first render, so a form submitted before hydration still sends it.

The visible input sets the field's data attributes: `data-disabled`, `data-valid` / `data-invalid`, `data-touched`, `data-dirty`, `data-filled` and `data-focused`.
