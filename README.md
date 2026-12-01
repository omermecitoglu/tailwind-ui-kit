# @omer-x/tailwind-ui-kit

Colorless React components built on [Base UI](https://base-ui.com) and [Tailwind CSS v4](https://tailwindcss.com). They handle structure and behavior: sizing, spacing, focus, transitions, loading states and form wiring. **Your app decides how they look.**

> **Status:** under active development. The API may change between versions.

## Principles

Read these before using or changing any component.

1. **Colorless bases.** Components ship without colors, background colors, border colors or any theme. You give them your look by wrapping them once in your app and using the wrapper everywhere.
2. **Everything is styleable.** Each component accepts `className`, and sub-parts are exposed through `render*` props (`renderLabel`, `renderErrors`, `renderThumb`, …). A `render` prop accepts an element, or a function that gets the props to spread and the component's state: `(props, state) => <a {...props} />` (the kit's [`RenderProp`](#renderprop) type).
3. **Style states with data attributes.** Components set attributes such as `data-disabled`, `data-checked` and `data-starting-style`. Target them with Tailwind variants (`data-disabled:opacity-50`). They are part of the kit's API and stay the same if Base UI is replaced.
4. **Naming.** `Base*` components are meant to be wrapped and themed. `Just*` components are bare elements that only add a `render` prop. Unprefixed components are layout and composition helpers.
5. **Client components.** All components are client components.
6. **Short for the common case, without losing power.** Each component is designed on its own: parts that always go together are combined, and Base UI's full capabilities stay available through props or optional parts.
7. **Never import Base UI in apps.** Base UI is an implementation detail and may be replaced someday. Apps use the kit's components only, and the kit's types never name Base UI types. To build your own component with a `render` prop, use the kit's [`useRender`](#userender) and [`mergeProps`](#mergeprops). If something you need isn't covered yet, add it to the kit instead of importing `@base-ui/react` (progress is tracked in #56).

## Installation

> Upgrading from `1.0.0-alpha.18`? See [`MIGRATION.md`](./MIGRATION.md) (also in `node_modules/@omer-x/tailwind-ui-kit/MIGRATION.md`).

```sh
npm install @omer-x/tailwind-ui-kit
```

Peer dependencies:

```sh
npm install react@19 react-dom@19 tailwindcss@4 @base-ui/react@1 zod@4
```

`BaseForm` needs [`@omer-x/next-form-actions`](https://github.com/omermecitoglu/next-form-actions) v2 for its action and result types, and `BaseFormField` needs [`zod`](https://zod.dev) v4 for its `schema` prop.

## Setup

Tailwind v4 does not scan `node_modules`, so the classes used inside the components won't be generated unless you add an `@source` line to your global CSS. The path is relative to the CSS file:

```css
/* src/app/globals.css */
@import "tailwindcss";
@source "../../node_modules/@omer-x/tailwind-ui-kit/dist";
```

That's the only setup. The kit ships no CSS files: everything, including the ripple animation, is Tailwind utilities.

Some components use the `dark:` variant (e.g. the backdrop of `BaseDialog.Popup`). They follow whatever `dark` variant your app defines.

## Theming: wrap once, use everywhere

Create your themed versions in your app and import those instead of the base components:

```tsx
// src/components/Button.tsx
"use client";
import { BaseButton } from "@omer-x/tailwind-ui-kit/button";
import { cn } from "cn";
import Spinner from "./Spinner";
import type { ComponentProps } from "react";

type ButtonProps = ComponentProps<typeof BaseButton> & {
  variant?: "primary" | "secondary",
};

const Button = ({ variant = "primary", className, ...props }: ButtonProps) => (
  <BaseButton
    {...props}
    spinner={<Spinner />} // your app's icon; the kit bundles no icons
    className={cn({
      "bg-blue-600 text-white hover:bg-blue-700 focus-visible:outline-blue-600": variant === "primary",
      "bg-neutral-200 text-neutral-900 hover:bg-neutral-300 focus-visible:outline-neutral-500": variant === "secondary",
    }, "data-disabled:opacity-50", className)}
  />
);

export default Button;
```

## Components

There is no root entry point. Import from the subpaths below.

### `@omer-x/tailwind-ui-kit/button`

#### `BaseButton`

A Base UI [`Button`](https://base-ui.com/react/components/button) with sizes, a pending state and a ripple effect on click.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `size` | `"lg" \| "md" \| "sm" \| "xs"` | `"md"` | Height, padding, font size and gap |
| `pending` | `boolean` | `false` | Shows the spinner, blocks clicks and keeps the button focusable |
| `spinner` | `ReactNode` | | Shown while pending. Without it nothing is shown, and `data-pending` still marks the state |
| `iconOnly` | `boolean` | `false` | A square button for a single icon. Requires `aria-label`. While pending, the spinner replaces the icon |
| `render` | `RenderProp<"button", ButtonState>` | | Render another element, e.g. your app's link. The state is `{ disabled }` |
| `nativeButton` | `boolean` | `true` | Set to `false` when `render` doesn't render a `<button>` |
| `focusableWhenDisabled` | `boolean` | `false` | Keeps a disabled button in the tab order |
| …rest | `<button>` props | | `disabled`, `type`, `onClick`, … |

- **Pending** means the `pending` prop is set, **or** the button has `type="submit"` and its form is submitting (a `BaseForm` or a form with a native action). Either way the button shows `spinner`, ignores clicks, keeps keyboard focus, and sets `aria-busy="true"` and `data-pending`.
- Children are laid out with flex and a size-based gap, so icons and text line up without extra markup.
- The ripple uses `bg-current`, so it follows the button's text color. It is skipped when `onClick` calls `preventDefault()`, and hidden when the user prefers reduced motion.
- The kit bundles no icons. Pass your own `spinner` (and icons as children), usually once in your themed wrapper.

```tsx
<Button size="sm" pending={isSaving}>Save</Button>
<Button iconOnly aria-label="Delete"><TrashIcon /></Button>
```

**Links that look like buttons:** render your app's own link (so typed routes keep working) and set `nativeButton={false}`:

```tsx
<Button render={<Link href="/products/new" />} nativeButton={false}>New product</Button>
```

#### `BaseToggle`

A Base UI [`Toggle`](https://base-ui.com/react/components/toggle): a two-state button that is pressed or not. It shares `BaseButton`'s sizes and ripple effect.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `pressed` | `boolean` | | Whether it's pressed, when controlled |
| `defaultPressed` | `boolean` | `false` | Whether it's pressed at first |
| `onPressedChange` | `(pressed: boolean, event: Event) => void` | | Called with the new state and the DOM event that changed it |
| `value` | `string` | | Identifies the toggle inside a `BaseToggleGroup` |
| `size` | `"lg" \| "md" \| "sm" \| "xs"` | `"md"` | Same heights, padding, font sizes and gaps as `BaseButton` |
| `iconOnly` | `boolean` | `false` | A square toggle for a single icon. Requires `aria-label` |
| `render` | `RenderProp<"button", ToggleState>` | | Render another element. The state is `{ pressed, disabled }` |
| `nativeButton` | `boolean` | `true` | Set to `false` when `render` doesn't render a `<button>` |
| …rest | `<button>` props | | `disabled`, `onClick`, `aria-label`, … (`type` is always `"button"`) |

It sets `aria-pressed`, plus `data-pressed` while pressed, `data-disabled` and `data-icon-only`. Style the pressed look with `data-pressed:`. The ripple is skipped when `onClick` calls `preventDefault()`.

```tsx
<BaseToggle
  iconOnly
  aria-label="Favorite"
  className="border border-neutral-400 data-pressed:bg-neutral-700 data-pressed:text-white"
>
  <StarIcon />
</BaseToggle>
```

#### `BaseToggleGroup`

A Base UI [`Toggle Group`](https://base-ui.com/react/components/toggle-group): shared state for the `BaseToggle`s inside it. Give every toggle a `value`. By default pressing one releases the others; arrow keys move focus between them.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` | `readonly string[]` | | The `value`s of the pressed toggles, when controlled |
| `defaultValue` | `readonly string[]` | | The `value`s of the toggles pressed at first |
| `onValueChange` | `(value: string[], event: Event) => void` | | Called with the pressed `value`s and the DOM event that changed them |
| `multiple` | `boolean` | `false` | Lets several toggles be pressed at once |
| `disabled` | `boolean` | `false` | Disables every toggle in the group |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | Arrow-key direction, and the layout direction |
| `loopFocus` | `boolean` | `true` | Moves focus from the last toggle back to the first with the arrow keys |
| `className` | `string` | | Classes for the group `<div>` (default `flex`, `flex-col` when vertical) |
| `render` | `RenderProp<"div", ToggleGroupState>` | | Render another element for the group |
| …rest | `<div>` props | | Name the group with `aria-label` or `aria-labelledby` |

Render functions get `ToggleGroupState`: `{ disabled, multiple, orientation }`. The group has `role="group"` and sets `data-orientation`, `data-disabled` and `data-multiple`. Each toggle keeps its own `data-pressed` / `data-disabled`.

```tsx
<BaseToggleGroup aria-label="Text alignment" defaultValue={["left"]} className="gap-1">
  <Toggle value="left">Left</Toggle>
  <Toggle value="center">Center</Toggle>
  <Toggle value="right">Right</Toggle>
</BaseToggleGroup>
```

### `@omer-x/tailwind-ui-kit/form`

#### `BaseInput`

A plain `<input>` with sizes, rounded corners and a transparent outline ready for focus styles. It accepts all input props plus `render`.

| Prop | Type | Default |
|------|------|---------|
| `size` | `"lg" \| "md" \| "sm" \| "xs"` | `"md"` |

```tsx
<BaseInput name="email" className="border border-neutral-300 focus:outline-blue-500" />
```

#### `BaseSwitch`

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

#### `BaseCheckbox`

A Base UI [`Checkbox`](https://base-ui.com/react/components/checkbox) with its label. Like `BaseSwitch`, it submits `"true"` / `"false"` by default, so its value always appears in form data, also inside `BaseForm`.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `label` | `ReactNode` | | Text next to the checkbox (required) |
| `labelClassName` | `string` | | Classes for the `<label>` around the checkbox and its text (default `flex items-center gap-2 text-sm font-normal`) |
| `icon` | `ReactNode` | | Shown inside the box when checked. The kit bundles none |
| `indeterminateIcon` | `ReactNode` | `icon` | Shown inside the box when indeterminate |
| `renderIndicator` | `RenderProp<"span", CheckboxState>` | | Style the indicator that holds the icon |
| `keepIndicatorMounted` | `boolean` | `false` | Keep the indicator in the DOM when unchecked (e.g. to animate it out) |
| `indeterminate` | `boolean` | `false` | Show the mixed state (`aria-checked="mixed"`). It doesn't change `checked` |
| `parent` | `boolean` | `false` | Make it the "select all" checkbox of a `BaseCheckboxGroup` with `allValues`. It checks or clears the whole group, is indeterminate when only some are checked, and isn't submitted |
| `value` | `string` | `"true"` | Submitted when checked |
| `uncheckedValue` | `string` | `"false"` | Submitted when unchecked |
| `onCheckedChange` | `(checked: boolean, event: Event) => void` | | Called with the new state and the DOM event that changed it |
| `render` | `RenderProp<"span", CheckboxState>` | | Render another element for the box |
| …rest | | | `name`, `checked`, `defaultChecked`, `disabled`, `readOnly`, `required`, `form`, `inputRef`, `nativeButton`, and `<span>` props |

Render functions get `CheckboxState`: `{ checked, disabled, readOnly, required, indeterminate }`. The box and the indicator set `data-checked` / `data-unchecked`, `data-indeterminate`, `data-disabled`, `data-readonly` and `data-required`. The indicator also sets `data-starting-style` / `data-ending-style` while it enters and leaves.

```tsx
<BaseCheckbox
  name="terms"
  label="I accept the terms"
  className="rounded border border-neutral-400 data-checked:border-blue-600 data-checked:bg-blue-600"
  renderIndicator={<span className="text-white" />}
  icon={<CheckIcon />}
/>
```

#### `BaseCheckboxGroup`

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

#### `BaseRadioGroup`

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

#### `BaseRadio`

A Base UI [`Radio`](https://base-ui.com/react/components/radio-group) with its label, for use inside `BaseRadioGroup`.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `label` | `ReactNode` | | Text next to the radio (required) |
| `value` | `string` | | Submitted under the group's `name` when selected (required) |
| `labelClassName` | `string` | | Classes for the `<label>` around the radio and its text (default `flex items-center gap-2 text-sm font-normal`) |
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

#### `BaseFieldset`

A Base UI [`Fieldset`](https://base-ui.com/react/components/fieldset): a native `<fieldset>` that groups related controls under a stylable legend. The legend is linked to the fieldset (`aria-labelledby`), so screen readers announce it as the group's name.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `legend` | `ReactNode` | | The caption, rendered before the children. Without it, no legend is rendered |
| `legendClassName` | `string` | | Classes for the legend `<div>` (default `font-semibold`) |
| `renderLegend` | `RenderProp<"div", FieldsetState>` | | Render another element for the legend (e.g. a heading) |
| `disabled` | `boolean` | | Disables every control inside, `BaseFormField`s included |
| `className` | `string` | | Classes for the `<fieldset>` (default `flex min-w-0 flex-col gap-3`) |
| `render` | `RenderProp<"fieldset", FieldsetState>` | | Render another element for the fieldset |
| …rest | | | `<fieldset>` props |

Render functions get `FieldsetState`: `{ disabled }`. The fieldset and the legend set `data-disabled` when disabled.

```tsx
<BaseFieldset legend="Billing address" className="rounded border p-4" legendClassName="border-b pb-2">
  <BaseFormField name="street" label="Street" schema={Schema.shape.street} />
  <BaseFormField name="city" label="City" schema={Schema.shape.city} />
</BaseFieldset>
```

#### `BaseForm`

A Base UI [`Form`](https://base-ui.com/react/components/form) connected to an action through React's `useActionState`. Actions are made with [`@omer-x/next-form-actions`](https://github.com/omermecitoglu/next-form-actions) (v2), which defines the result shape. Install it next to the kit:

```sh
npm install @omer-x/next-form-actions@^2.0.0-alpha.1
```

| Prop | Type | Description |
|------|------|-------------|
| `action` | `FormAction<Data>` | The action, e.g. `saveProduct` or `completeSale.bind(null, saleId)`. `Data` is what it returns on success |
| `formatMessage` | `(code: string, params?: Record<string, unknown>) => string` | Turns error codes and message texts into display text (see below). Without it, codes are shown as they are |
| `onResult` | `(result: FormActionState<Data>) => void` | Called once per completed submission, when the action returns. Never on mount |
| `resetOnSuccess` | `boolean` | After a successful result, reset every field inside the form to its default (see below) |
| `defaultValues` | `Record<string, unknown>` | Initial values, used by `onlyDirty` |
| `onlyDirty` | `boolean` | Submit only the fields whose value differs from `defaultValues`. Fields are compared by name, so multi-selects and checkbox groups take an array default. A changed field with no value (an unchecked checkbox, a cleared multi-select) is sent as an empty value |
| …rest | `<form>` props | Except `action` |

**How the result is used.** The action resolves to `{ status: "idle" }`, `{ status: "success", data }` or `{ status: "failure", fieldErrors, message? }`:

- `fieldErrors[name]` are shown under the `BaseFormField` with that `name`. A field can have several errors.
- `message` (`{ type: "error" | "warning", text }`) is a **form-level message**.
- Field errors with no matching field in the form (a schema field you didn't render, or an object-level refine without a `path`, under the `""` key) also become form-level messages, so they are never silently lost.
- `BaseForm` renders no form-level messages itself. Show them wherever you like with `useFormMessages()`.

The form never resets after a submission, so after a failure the user keeps what they typed. That includes controlled checkboxes and selects.

**`formatMessage`** receives every text the form shows:

| What | `code` | `params` |
|------|--------|----------|
| Server field error | Zod issue code or your custom code: `required`, `too_small`, `invalid_email`, `taken`, … | From the error, e.g. `{ minimum: 3, origin: "string" }` |
| Browser validity state | `valueMissing`, `typeMismatch`, `patternMismatch`, `tooShort`, `tooLong`, `rangeUnderflow`, `rangeOverflow`, `stepMismatch`, `badInput` | `{ minimum }` for `tooShort` / `rangeUnderflow`, `{ maximum }` for `tooLong` / `rangeOverflow` (taken from the field's schema) |
| Form message | The message's `text`, e.g. `SALE_ALREADY_COMPLETED` | none |

It is a function, so it can't be passed from a server component. Set it once in your themed form wrapper, and every form in the app gets translated messages:

```tsx
// src/components/Form.tsx
"use client";
import { BaseForm } from "@omer-x/tailwind-ui-kit/form";
import { useTranslations } from "next-intl";
import type { ComponentProps } from "react";

const Form = <Data,>(props: ComponentProps<typeof BaseForm<Data>>) => {
  const t = useTranslations("Form");
  return <BaseForm {...props} formatMessage={(code, params) => t(code, params as Record<string, string>)} />;
};

export default Form;
```

```json
{
  "Form": {
    "required": "This field is required",
    "valueMissing": "This field is required",
    "too_small": "{origin, select, string {At least {minimum, plural, one {# character} other {# characters}}} other {At least {minimum}}}",
    "tooShort": "At least {minimum, plural, one {# character} other {# characters}}",
    "SALE_ALREADY_COMPLETED": "This sale is already completed"
  }
}
```

**`resetOnSuccess`** remounts the form's children after a successful result. Uncontrolled inputs go back to their `defaultValue`, and components inside the form lose their state, including controlled ones. State kept *outside* the form (e.g. in the page that renders it) is not reset.

```tsx
// actions.ts
"use server";
export const saveProfile = defineFormAction({
  schema: z.object({ name: z.string().min(3) }),
  action: input => async () => {
    if (await isDown()) displayMessage("error", "SERVER_DOWN");
    return await save(input);                       // becomes state.data
  },
});
```

```tsx
<Form action={saveProfile} onResult={result => result.status === "success" && dialog.close()} className="flex flex-col gap-4">
  <FormAlerts />
  <FormField name="name" label="Name" schema={z.string().min(3)} />
  <Button type="submit">Save</Button>
</Form>
```

Forms can be nested. A submit inside an inner form does not submit the outer one.

#### `useFormMessages`

Returns the form-level messages of the latest result of the surrounding `BaseForm`, already passed through `formatMessage`. Call it anywhere inside the form.

```ts
const { messages, submissionId } = useFormMessages();
// messages: { key: string, type: "error" | "warning", text: string }[]
// submissionId: changes once per completed submission
```

```tsx
// Inline alerts, placed anywhere in the form
const FormAlerts = () => {
  const { messages } = useFormMessages();
  return messages.map(m => <Alert key={m.key} type={m.type}>{m.text}</Alert>);
};

// Toasts: fire once per submission, not on every re-render
const FormToasts = () => {
  const { messages, submissionId } = useFormMessages();
  const { add } = useToast();
  useEffect(() => {
    messages.forEach(m => add({ type: m.type, description: m.text }));
  }, [submissionId]);
  return null;
};
```

#### `BaseFormField`

A Base UI [`Field`](https://base-ui.com/react/components/field) made of a label, a control and error messages. It reads native validation constraints (`required`, `minLength`, `max`, …) from a Zod schema, and the form checks them in the browser before the action runs: an invalid field blocks the submit and shows its error (`valueMissing`, `tooShort`, …) through `formatMessage`.

| Prop | Type | Description |
|------|------|-------------|
| `name` | `string` | Field name. It also links the server errors in `fieldErrors[name]` |
| `schema` | `ZodType` | Source of the HTML constraints applied to the control |
| `label` | `string` | Label text. No label is rendered when omitted |
| `control` | `RenderProp<"input", FieldState>` | The input to render, as Base UI's `Field.Control` (so it gets `aria-invalid`, `data-invalid`, … and is validated). Defaults to a plain `<input>`. Pass your themed input here |
| `children` | `(constraints: FieldConstraints) => ReactNode` | Renders a control that isn't a single `<input>` (e.g. [`BaseAutocomplete`](#baseautocomplete)) instead of `control`. Gets the constraints read from `schema` (`required`, `minLength`, …); pass on the ones the control supports. The control takes the field's `name` by itself |
| `renderLabel` | `RenderProp<"label", FieldState>` | Style the label |
| `renderErrors` | `RenderProp<"div", FieldState>` | Style client-side and server-side error messages. Each error is its own element |
| `className` | `string` | Classes for the field root (a flex column by default) |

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

The browser can check only the rules that map to HTML attributes (`required`, `minLength`, `maxLength`, `min`, `max`, …). Refinements, transforms, cross-field rules and async checks such as "username taken" only run on the server, and come back as `fieldErrors`. Users can also bypass browser checks, so **the server action must always validate the full schema**. The client constraints only give earlier feedback.

#### `BaseAutocomplete`

A Base UI [`Autocomplete`](https://base-ui.com/react/components/autocomplete): a text input that suggests matching items as you type. The input is free text; choosing an item fills it in. A simple one needs no more than this:

```tsx
import { BaseAutocomplete } from "@omer-x/tailwind-ui-kit/form";

<BaseAutocomplete items={fruits}>
  <BaseAutocomplete.Input aria-label="Fruit" className="border border-neutral-300" />
  <BaseAutocomplete.Popup sideOffset={4} className="rounded-md bg-white py-1 shadow-lg">
    <BaseAutocomplete.Empty className="px-3 not-empty:py-1.5">No fruits found</BaseAutocomplete.Empty>
    <BaseAutocomplete.List>
      {(fruit: string) => (
        <BaseAutocomplete.Item key={fruit} value={fruit} className="px-3 py-1.5 data-highlighted:bg-blue-600">
          {fruit}
        </BaseAutocomplete.Item>
      )}
    </BaseAutocomplete.List>
  </BaseAutocomplete.Popup>
</BaseAutocomplete>
```

The parts are reached with dot notation, which only works in client components. Build autocompletes in a `"use client"` file, e.g. your app's themed wrapper.

| Part | Renders | Description |
|------|---------|-------------|
| `BaseAutocomplete` | nothing | Groups the parts, holds the input's value and filters `items` |
| `.Input` | `<input>` | The text input. Takes `size` (`"lg" \| "md" \| "sm" \| "xs"`, default `"md"`), the same sizes as `BaseInput` |
| `.InputGroup` | `<div>` | Optional. Wraps the input with a trigger and a clear button (`relative flex items-center`). The popup is placed against it |
| `.Trigger` | `<button>` | Opens the popup. `data-popup-open` while it's open |
| `.Icon` | `<span>` | A decorative icon, hidden from assistive technology. Bring your own icon as children |
| `.Clear` | `<button>` | Clears the input. Only rendered while the input has a value (`keepMounted` keeps it) |
| `.Value` | nothing | The input's value, or a function of it, anywhere inside the root |
| `.Popup` | `<div>` | The floating container, portaled and positioned. As wide as the input, never taller than the space left (max `24rem`), with scale and fade transitions |
| `.Status` | `<div>` | A live region for screen readers ("Loading…", "12 results") |
| `.Empty` | `<div>` | Its children show only when no item matches. Always rendered (it's a live region): style it with `not-empty:` / `empty:` |
| `.List` | `<div>` | The scrollable list. Children can be a function that renders each filtered item (or group). `data-empty` when nothing matches |
| `.Item` | `<div>` | An option (`flex items-center gap-2`). `value` is the item. `data-highlighted`, `data-disabled` |
| `.Group` | `<div>` | A group of items. Pass the group's `items` to use `.Collection` inside |
| `.GroupLabel` | `<div>` | Names a group |
| `.Collection` | nothing | Renders the filtered items of the surrounding group with a function |
| `.Separator` | `<div>` | A `role="separator"` line, with `data-orientation` |
| `.Row` | `<div>` | A row of items when the root has `grid` |

Every part takes `className` and a `render` prop. Render functions get the part's state (`AutocompleteInputState`, `AutocompleteItemState`, `AutocompletePopupState`, …), which is also set as data attributes: `data-open`, `data-popup-side`, `data-list-empty`, `data-highlighted`, `data-side`, `data-align`, `data-starting-style`, … The input, input group and trigger also carry the field's state (`data-invalid`, `data-dirty`, `data-touched`, `data-filled`, `data-focused`).

`BaseAutocomplete` props:

| Prop | Type | Description |
|------|------|-------------|
| `items` | `Item[] \| { items: Item[] }[]` | The items, flat or in groups. Filtered by the input's value and passed to `List`'s function children |
| `filteredItems` | same as `items` | Items you filtered yourself, shown instead |
| `filter` | `(item, query, itemToString?) => boolean \| null` | Decides what matches. `null` turns filtering off. Defaults to a case-insensitive "contains" |
| `limit` | `number` | Shows at most this many matches |
| `mode` | `"list" \| "both" \| "inline" \| "none"` | `list` (default) filters; `both` also fills the input with the highlighted item; `inline` only fills; `none` does neither |
| `itemToStringValue` | `(item) => string` | Text of an object item. `{ value, label }` objects use `label` without it |
| `value` / `defaultValue` | `string` | The input's value, controlled / uncontrolled |
| `onValueChange` | `(value, event) => void` | Called with the new value and the DOM event (none when changed from code) |
| `open` / `defaultOpen` | `boolean` | The popup's state |
| `onOpenChange` | `(open, event) => void` | Called with the new state and the DOM event |
| `onOpenChangeComplete` | `(open) => void` | Called after the transition ends |
| `openOnInputClick` | `boolean` | Opens the popup on click |
| `autoHighlight` | `boolean \| "always"` | Highlights the first match while typing (`"always"`: also on open) |
| `keepHighlight` | `boolean` | Keeps the highlight when the pointer leaves the list |
| `highlightItemOnHover` | `boolean` | Default `true`. `false` lets `:hover` and `data-highlighted` differ |
| `onItemHighlighted` | `(item, { reason, index }) => void` | `reason` is `"keyboard"`, `"pointer"` or `"none"` |
| `loopFocus` | `boolean` | Default `true`. Arrow keys wrap around the list |
| `submitOnItemClick` | `boolean` | Submits the form when an item is chosen (e.g. a search box) |
| `grid` | `boolean` | Items in `Row`s, navigated with all four arrow keys |
| `inline` | `boolean` | Renders the list in place, without a popup. Use with `open` |
| `modal` | `boolean` | Locks page scroll and outside pointer input while open |
| `virtualized` | `boolean` | For lists rendered by a virtualizer (give each item its `index`) |
| `locale` | `Intl.LocalesArgument` | Locale of the default filter |
| `name`, `form`, `id`, `required`, `disabled`, `readOnly` | | Form props. Inside `BaseFormField`, the field's `name` is used |
| `inputRef` | `Ref<HTMLInputElement>` | The hidden input used for validation |
| `actionsRef` | `RefObject<AutocompleteActions>` | `actionsRef.current?.close()` |

`BaseAutocomplete.Popup` props, besides `<div>` props:

| Prop | Description |
|------|-------------|
| `side`, `align` | Placement against the input (group). Default `"bottom"`, `"start"` |
| `sideOffset`, `alignOffset` | Offsets in pixels, or a function of the placement and sizes |
| `anchor`, `positionMethod`, `collisionBoundary`, `collisionPadding`, `collisionAvoidance`, `sticky`, `disableAnchorTracking` | Positioning control |
| `renderPositioner` | Replaces the element that positions the popup, e.g. `<div className="z-50" />` |
| `container`, `keepMounted` | Portal target (default `<body>`), and keeping the popup in the DOM while closed |
| `backdrop`, `renderBackdrop` | Renders a `fixed inset-0` backdrop (off by default, use it with `modal`) |
| `arrow`, `renderArrow`, `arrowPadding` | An arrow pointing at the input. Rendered when `arrow` (its content, e.g. an `<svg>`) or `renderArrow` is given |
| `finalFocus` | The element focused when the popup closes |

**Your own filtering.** `useAutocompleteFilter(options?)` returns locale-aware matchers (`contains`, `startsWith`, `endsWith`, accent- and case-insensitive by default). Pass one as `filter`, or filter items yourself and pass `filteredItems`:

```tsx
const filter = useAutocompleteFilter();
<BaseAutocomplete items={fruits} filter={filter.startsWith}>…</BaseAutocomplete>
```

**In a form.** Put it in `BaseFormField`'s `children`. The field gives it its `name`, label, validation, server errors and `data-invalid`, and `onlyDirty` sees its value. Only `required` is checked in the browser; other schema rules are checked by the server:

```tsx
<BaseFormField name="fruit" label="Fruit" schema={Schema.shape.fruit}>
  {constraints => (
    <BaseAutocomplete items={fruits} required={constraints.required}>
      …
    </BaseAutocomplete>
  )}
</BaseFormField>
```

#### `BaseSelect`

A Base UI [`Select`](https://base-ui.com/react/components/select): choose a predefined value from a dropdown. Like a native `<select>`, the popup opens over the trigger with the selected item on top of the value. A simple one:

```tsx
import { BaseSelect } from "@omer-x/tailwind-ui-kit/form";

const fruits = { apple: "Apple", banana: "Banana", cherry: "Cherry" };

<BaseSelect items={fruits}>
  <BaseSelect.Label>Fruit</BaseSelect.Label>
  <BaseSelect.Trigger className="border border-neutral-300">
    <BaseSelect.Value placeholder="Pick a fruit" className="data-placeholder:text-neutral-500" />
    <BaseSelect.Icon><ChevronIcon /></BaseSelect.Icon>
  </BaseSelect.Trigger>
  <BaseSelect.Popup className="rounded-md bg-white py-1 shadow-lg">
    <BaseSelect.List>
      {Object.entries(fruits).map(([value, label]) => (
        <BaseSelect.Item key={value} value={value} className="px-2 py-1.5 data-highlighted:bg-blue-600">
          <BaseSelect.ItemIndicator><CheckIcon /></BaseSelect.ItemIndicator>
          <BaseSelect.ItemText>{label}</BaseSelect.ItemText>
        </BaseSelect.Item>
      ))}
    </BaseSelect.List>
  </BaseSelect.Popup>
</BaseSelect>
```

The parts are reached with dot notation, which only works in client components. Build selects in a `"use client"` file, e.g. your app's themed wrapper.

| Part | Renders | Description |
|------|---------|-------------|
| `BaseSelect` | a hidden `<input>` | Groups the parts and holds the value. The hidden input carries the value for the form |
| `.Label` | `<div>` | Names the trigger. Not needed inside `BaseFormField`, whose `label` names it |
| `.Trigger` | `<button>` | Shows the value and opens the popup (`flex items-center justify-between gap-2`). Takes `size` (`"lg" \| "md" \| "sm" \| "xs"`, default `"md"`), the same sizes as `BaseInput`. `data-popup-open`, `data-placeholder` |
| `.Value` | `<span>` | The selected item's label (`min-w-0 flex-1 truncate`). `placeholder` shows while nothing is selected (`data-placeholder`). Children can be a function of the value |
| `.Icon` | `<span>` | A decorative icon (e.g. a chevron), hidden from assistive technology. Bring your own icon as children |
| `.Popup` | `<div>` | The floating container, portaled and positioned. At least as wide as the trigger, with scale and fade transitions (none while it's over the trigger) |
| `.List` | `<div>` | The scrollable list, never taller than the space left in the viewport |
| `.Item` | `<div>` | An option (`flex items-center gap-2`). `value` is what it selects (`null` clears the selection), `label` its typeahead text. `data-selected`, `data-highlighted`, `data-disabled` |
| `.ItemText` | `<div>` | The item's text. Over the trigger, it's lined up with the value |
| `.ItemIndicator` | `<span>` | Marks the selected item. Only rendered while selected (`keepMounted` keeps it, e.g. to keep texts lined up). Bring your own icon, and give it `aria-hidden` so it stays out of the item's accessible name |
| `.Group` | `<div>` | A group of items |
| `.GroupLabel` | `<div>` | Names a group |
| `.Separator` | `<div>` | A line between items or groups, with `data-orientation`. It has `role="presentation"`: a listbox can't hold separators |
| `.ScrollUpArrow`, `.ScrollDownArrow` | `<div>` | Put them in `.Popup`, next to `.List`. They scroll the list while hovered, and are only rendered while it can scroll their way (`keepMounted` keeps them). Pinned to the popup's top / bottom edge. No content by default: bring your own icon |

Every part takes `className` and a `render` prop. Render functions get the part's state (`SelectTriggerState`, `SelectItemState`, `SelectPopupState`, …), which is also set as data attributes: `data-open`, `data-popup-side`, `data-placeholder`, `data-selected`, `data-highlighted`, `data-side`, `data-align`, `data-starting-style`, … The trigger and `.Label` also carry the field's state (`data-invalid`, `data-dirty`, `data-touched`, `data-filled`, `data-focused`).

`BaseSelect` props:

| Prop | Type | Description |
|------|------|-------------|
| `value` / `defaultValue` | `Value \| null` (an array with `multiple`) | The selected value, controlled / uncontrolled |
| `onValueChange` | `(value, event) => void` | Called with the new value and the DOM event (none when changed from code) |
| `multiple` | `boolean` | Lets the user select several items. The popup stays open while choosing |
| `items` | `Record<string, ReactNode> \| { value, label }[] \| { items }[]` | The items' labels, so `.Value` shows the selected label (not the raw value) before the popup has ever opened |
| `itemToStringLabel` | `(value) => string` | Text shown for an object value. `{ value, label }` objects use `label` without it |
| `itemToStringValue` | `(value) => string` | Text submitted for an object value. `{ value, label }` objects use `value` without it |
| `isItemEqualToValue` | `(itemValue, value) => boolean` | Matches object values, e.g. by id. Defaults to `Object.is` |
| `open` / `defaultOpen` | `boolean` | The popup's state |
| `onOpenChange` | `(open, event) => void` | Called with the new state and the DOM event |
| `onOpenChangeComplete` | `(open) => void` | Called after the transition ends |
| `modal` | `boolean` | Default `true`. Locks page scroll and outside pointer input while open |
| `highlightItemOnHover` | `boolean` | Default `true`. `false` lets `:hover` and `data-highlighted` differ |
| `name`, `form`, `autoComplete`, `id`, `required`, `disabled`, `readOnly` | | Form props. Inside `BaseFormField`, the field's `name` is used |
| `inputRef` | `Ref<HTMLInputElement>` | The hidden input |
| `actionsRef` | `RefObject<SelectActions>` | `actionsRef.current?.close()` |

`BaseSelect.Popup` props, besides `<div>` props:

| Prop | Description |
|------|-------------|
| `alignItemWithTrigger` | Default `true`: the popup opens over the trigger (`data-side="none"`), and `side`, `align` and their offsets don't apply. Touch input and too little space fall back to a regular placement. `false` always places it beside the trigger |
| `side`, `align` | Placement against the trigger. Default `"bottom"`, `"center"` |
| `sideOffset`, `alignOffset` | Offsets in pixels, or a function of the placement and sizes |
| `anchor`, `positionMethod`, `collisionBoundary`, `collisionPadding`, `collisionAvoidance`, `sticky`, `disableAnchorTracking` | Positioning control |
| `renderPositioner` | Replaces the element that positions the popup, e.g. `<div className="z-50" />` |
| `container` | Portal target (default `<body>`) |
| `backdrop`, `renderBackdrop` | Renders a `fixed inset-0` backdrop (off by default) |
| `arrow`, `renderArrow`, `arrowPadding` | An arrow pointing at the trigger. Rendered when `arrow` (its content, e.g. an `<svg>`) or `renderArrow` is given. Only shows while the popup is beside the trigger |
| `finalFocus` | The element focused when the popup closes. Defaults to the trigger |

**Several values.** With `multiple`, the value is an array. Render it in `.Value` with a function:

```tsx
<BaseSelect multiple items={fruits}>
  <BaseSelect.Trigger>
    <BaseSelect.Value placeholder="Pick fruits">
      {(values: string[]) => values.map(value => fruits[value]).join(", ")}
    </BaseSelect.Value>
  </BaseSelect.Trigger>
  …
</BaseSelect>
```

**In a form.** Put it in `BaseFormField`'s `children`. The field gives it its `name`, label, validation, server errors and `data-invalid`, and `onlyDirty` sees its value (`defaultValues` holds the item values, an array with `multiple`). `BaseForm` never resets the form after a submit (#4), so the select keeps its value. Only `required` is checked in the browser; other schema rules are checked by the server:

```tsx
<BaseFormField name="fruit" label="Fruit" schema={Schema.shape.fruit}>
  {constraints => (
    <BaseSelect items={fruits} required={constraints.required}>
      …
    </BaseSelect>
  )}
</BaseFormField>
```

#### `BaseSlider`

A Base UI [`Slider`](https://base-ui.com/react/components/slider): pick a number, or a range of numbers, within known bounds by dragging a thumb, pressing the track or using the keyboard (arrows by `step`, Page Up / Page Down by `largeStep`, Home / End to the bounds). It renders a `<div>` with the label and the value on top and the control below (`flex flex-wrap`). An array value makes a range slider with one thumb per value.

```tsx
import { BaseSlider } from "@omer-x/tailwind-ui-kit/form";

<BaseSlider
  label="Volume"
  defaultValue={40}
  showValue
  trackClassName="bg-neutral-200"
  indicatorClassName="bg-blue-600"
  thumbClassName="border-2 border-blue-600 bg-white outline-blue-500"
/>
```

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` / `defaultValue` | `number \| number[]` | | The value, controlled / uncontrolled. An array makes a range |
| `onValueChange` | `(value, event) => void` | | Called on every move with the new value and the DOM event |
| `onValueCommitted` | `(value, event) => void` | | Called with the final value when a drag ends or a key press is done |
| `min` / `max` | `number` | `0` / `100` | The bounds |
| `step` | `number` | `1` | Values snap to multiples of it, counted from `min` |
| `largeStep` | `number` | `10` | The step of Page Up / Page Down and Shift + arrows |
| `minStepsBetweenValues` | `number` | `0` | The minimum gap between the thumbs of a range, in steps |
| `thumbCollisionBehavior` | `"push" \| "swap" \| "none"` | `"push"` | What thumbs of a range do when they meet while dragging |
| `thumbAlignment` | `"center" \| "edge" \| "edge-client-only"` | `"center"` | Where the thumbs sit at the bounds: centered on the control's edge, or inside it |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | A vertical slider stacks the parts in a column. Give it a height |
| `disabled` | `boolean` | | |
| `name`, `form` | `string` | | Form props. Each thumb submits its value under `name`, so a range sends one value per thumb. Inside `BaseFormField`, the field's `name` is used |
| `format` | `Intl.NumberFormatOptions` | | How values are formatted for the value text and screen readers |
| `locale` | `Intl.LocalesArgument` | runtime locale | The locale used to format values |
| `label` | `ReactNode` | | The visible name. It labels every thumb. Not needed inside `BaseFormField`, whose `label` names it |
| `labelClassName` | `string` | | Classes for the label `<div>` (default `grow` while horizontal) |
| `renderLabel` | `RenderProp<"div", SliderState>` | | Render another element for the label |
| `showValue` | `boolean \| (formattedValues, values) => ReactNode` | `false` | Shows the value as text next to the label (a range shows `20 – 80`). A function shows something else, e.g. `` (f) => f.join(" to ") `` |
| `valueClassName` | `string` | | Classes for the value `<output>` (default `ms-auto tabular-nums` while horizontal) |
| `renderValue` | `RenderProp<"output", SliderState>` | | Render another element for the value |
| `size` | `"lg" \| "md" \| "sm" \| "xs"` | `"md"` | The track's thickness (`2` / `1.5` / `1` / `0.5`) and the thumbs' size (`size-5` / `4` / `3.5` / `3`) |
| `controlClassName` | `string` | | Classes for the control `<div>`, the area that reacts to the pointer (default `flex touch-none items-center select-none`, full width with `py-2` while horizontal) |
| `renderControl` | `RenderProp<"div", SliderState>` | | Render another element for the control |
| `trackClassName` | `string` | | Classes for the track `<div>` (default `rounded-full`, full length) |
| `renderTrack` | `RenderProp<"div", SliderState>` | | Render another element for the track |
| `indicatorClassName` | `string` | | Classes for the indicator `<div>`, the filled part (default `rounded-full`). Its position and length are set inline |
| `renderIndicator` | `RenderProp<"div", SliderState>` | | Render another element for the indicator |
| `thumbClassName` | `string` | | Classes for every thumb `<div>` (default `rounded-full`, a focus outline through `has-focus-visible:outline-2 outline-offset-2`: set its color) |
| `renderThumb` | `RenderProp<"div", SliderState>` | | Render another element for the thumbs. Keep `props.children`: it holds the thumb's `<input type="range">` |
| `getAriaLabel` | `(index) => string` | | The thumbs' accessible names. Use it without a `label`, or to name the thumbs of a range |
| `getAriaValueText` | `(formattedValue, value, index) => string` | | What screen readers announce for a thumb's value |
| `children` | `ReactNode` | | Lays out the parts yourself (see below). The built-in label, value and control aren't rendered then |
| `className` | `string` | | Classes for the root `<div>` |
| `render` | `RenderProp<"div", SliderState>` | | Render another element for the root |
| …rest | | | `<div>` props |

To place the parts yourself, pass them as children. Dot notation only works in client components.

```tsx
<BaseSlider defaultValue={[20, 80]} className="flex-col items-stretch">
  <BaseSlider.Label>Price</BaseSlider.Label>
  <BaseSlider.Control>
    <BaseSlider.Track className="bg-neutral-200">
      <BaseSlider.Indicator className="bg-blue-600" />
      <BaseSlider.Thumb index={0} className="bg-blue-600" getAriaLabel={() => "Minimum price"} />
      <BaseSlider.Thumb index={1} className="bg-blue-600" getAriaLabel={() => "Maximum price"} />
    </BaseSlider.Track>
  </BaseSlider.Control>
  <BaseSlider.Value>{formatted => formatted.join(" to ")}</BaseSlider.Value>
</BaseSlider>
```

| Part | Renders | Props |
|------|---------|-------|
| `BaseSlider.Label` | `<div>` | `className`, `render` |
| `BaseSlider.Value` | `<output>` | `className`, `render`, `children?: (formattedValues, values) => ReactNode` |
| `BaseSlider.Control` | `<div>` | `className`, `render` |
| `BaseSlider.Track` | `<div>` | `size`, `className`, `render` |
| `BaseSlider.Indicator` | `<div>` | `className`, `render` |
| `BaseSlider.Thumb` | `<div>` with a hidden `<input type="range">` | `index` (needed to server-render a range), `size`, `disabled`, `getAriaLabel`, `getAriaValueText`, `inputRef`, `onFocus` / `onBlur` / `onKeyDown` (on the input), `className`, `render` |

Render functions get `SliderState`: `{ values, min, max, step, orientation, disabled, dragging, activeThumbIndex, touched, dirty, valid, focused }`. Every part sets `data-orientation`, `data-disabled` and `data-dragging`; inside `BaseFormField` also `data-valid` / `data-invalid`, `data-touched`, `data-dirty` and `data-focused`. Thumbs set `data-index`.

**In a form.** Put it in `BaseFormField`'s `children`. The field gives it its `name`, label, server errors and `data-invalid`, and `onlyDirty` sees its value (`defaultValues` holds a number, or an array for a range). Read the bounds from the schema:

```tsx
<BaseFormField name="rating" label="Rating" schema={z.coerce.number().int().min(0).max(10)}>
  {constraints => (
    <BaseSlider defaultValue={5} min={Number(constraints.min)} max={Number(constraints.max)} showValue />
  )}
</BaseFormField>
```

### `@omer-x/tailwind-ui-kit/dialog`

#### `BaseDialog`

A Base UI [`Dialog`](https://base-ui.com/react/components/dialog) made of a few parts. `Popup` brings its portal and backdrop, so a simple dialog needs no more than this:

```tsx
import { BaseDialog } from "@omer-x/tailwind-ui-kit/dialog";

<BaseDialog>
  <BaseDialog.Trigger render={<Button />}>Delete</BaseDialog.Trigger>
  <BaseDialog.Popup className="rounded-lg bg-white p-6 shadow-lg">
    <BaseDialog.Title>Delete item?</BaseDialog.Title>
    <BaseDialog.Description>This can't be undone.</BaseDialog.Description>
    <BaseDialog.Close render={<Button />}>Cancel</BaseDialog.Close>
  </BaseDialog.Popup>
</BaseDialog>
```

The parts are reached with dot notation (`BaseDialog.Popup`), which only works in client components. Build dialogs in a `"use client"` file, e.g. your app's themed wrapper.

| Part | Renders | Description |
|------|---------|-------------|
| `BaseDialog` | nothing | Groups the parts and holds the open state |
| `BaseDialog.Trigger` | `<button>` | Opens the dialog. `data-popup-open` while its dialog is open |
| `BaseDialog.Popup` | `<div>` | The dialog's window, portaled with a backdrop. Centered, with scale and fade transitions. Nested dialogs stack with an offset and scale down |
| `BaseDialog.Title` | `<h2>` | The heading that names the dialog (`text-xl font-semibold`) |
| `BaseDialog.Description` | `<p>` | Describes the dialog to assistive technology |
| `BaseDialog.Close` | `<button>` | Closes the dialog |

Every part takes `className` and `render`. `Trigger` and `Close` also take `nativeButton` (set it to `false` when `render` doesn't render a `<button>`).

`BaseDialog` props:

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `open` / `defaultOpen` | `boolean` | `false` | Controlled / initial open state |
| `onOpenChange` | `(open, event) => void` | | Called with the new state and the DOM event that changed it (`undefined` when changed from code) |
| `onOpenChangeComplete` | `(open) => void` | | Called after the open or close transition ends |
| `modal` | `boolean \| "trap-focus"` | `true` | `true` traps focus, locks page scroll and blocks outside pointer input. `"trap-focus"` only traps focus. `false` leaves the page usable |
| `disablePointerDismissal` | `boolean` | `false` | Keeps the dialog open on outside presses |
| `handle` | `DialogHandle<Payload>` | | Connects triggers outside the dialog and opens it from code (see below) |
| `triggerId` / `defaultTriggerId` | `string \| null` | | The trigger a controlled / initially open dialog belongs to |
| `children` | `ReactNode \| ({ payload }) => ReactNode` | | The parts, or a function that gets the payload of the trigger that opened the dialog |

`BaseDialog.Popup` props:

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `size` | `"lg" \| "md" \| "sm" \| "xs"` | `"md"` | Width: `xs` 288px, `sm` 320px, `md` 384px, `lg` 512px. Never wider than the viewport. Other widths go through `className` |
| `initialFocus` | `DialogFocusTarget` | `true` | The element focused on open: `true` (first tabbable element), `false` (don't move focus), a ref, or a function of the interaction type (`"mouse"`, `"touch"`, `"pen"`, `"keyboard"`) |
| `finalFocus` | `DialogFocusTarget` | `true` | The element focused on close. `true` is the trigger |
| `container` | `HTMLElement \| ShadowRoot \| RefObject \| null` | `<body>` | Where the popup is portaled to |
| `keepMounted` | `boolean` | `false` | Keeps the popup in the DOM while closed |
| `backdrop` | `boolean` | `true` | Set to `false` for no backdrop. Nested dialogs never render one |
| `renderBackdrop` | `RenderProp<"div", DialogBackdropState>` | | Style or replace the backdrop: a fixed full-screen black overlay (`opacity-20`, `dark:opacity-70`) with a fade transition. A `className` on the element wins over the kit's conflicting classes (`<div className="opacity-50" />`). A function gets the kit's classes in `props.className` |
| `render` | `RenderProp<"div", DialogPopupState>` | | The state is `{ open, nested, nestedDialogOpen }` |

Data attributes: the popup and backdrop have `data-open` / `data-closed` and `data-starting-style` / `data-ending-style` during transitions. The popup also has `data-nested` (inside another dialog) and `data-nested-dialog-open` (a dialog inside it is open).

**Nested dialogs:** put a `BaseDialog` inside another one's `Popup`. It stacks on top, and the outer popup gets a light overlay while the inner one is open.

#### `createDialogHandle`

Opens one dialog from triggers anywhere on the page, or from code. Each trigger can pass a `payload`, which the dialog's function children receive:

```tsx
import { BaseDialog, createDialogHandle } from "@omer-x/tailwind-ui-kit/dialog";

const deleteDialog = createDialogHandle<{ id: string, name: string }>();

// triggers anywhere on the page
<BaseDialog.Trigger handle={deleteDialog} payload={{ id: p.id, name: p.name }} render={<Button />}>Delete</BaseDialog.Trigger>

// one dialog on the page
<BaseDialog handle={deleteDialog}>
  {({ payload }) => payload && (
    <BaseDialog.Popup size="sm">
      <BaseDialog.Title>Delete {payload.name}?</BaseDialog.Title>
    </BaseDialog.Popup>
  )}
</BaseDialog>

// from code
deleteDialog.openWithPayload({ id, name });
```

A `DialogHandle<Payload>` has `open(triggerId?)`, `openWithPayload(payload)`, `close()` and `isOpen`.

- Calls are **ignored while the dialog isn't mounted**. Keep the `BaseDialog` with the handle rendered.
- Call them **from event handlers or effects, never during render**.

#### `BaseAlertDialog`

A Base UI [`Alert Dialog`](https://base-ui.com/react/components/alert-dialog): a modal dialog the user has to respond to. It works like `BaseDialog`, with these differences:

- The popup has `role="alertdialog"`.
- It is always modal, and outside presses don't close it. Escape and `Close` buttons still do. There are no `modal` or `disablePointerDismissal` props.
- `Popup`, `Title`, `Description` and `Close` are `BaseDialog`'s parts, so they look the same and take the same props (`size`, `initialFocus`, `renderBackdrop`, …).

```tsx
import { BaseAlertDialog } from "@omer-x/tailwind-ui-kit/dialog";

<BaseAlertDialog>
  <BaseAlertDialog.Trigger render={<Button />}>Discard draft</BaseAlertDialog.Trigger>
  <BaseAlertDialog.Popup size="sm" className="rounded-lg bg-white p-6 shadow-lg">
    <BaseAlertDialog.Title>Discard draft?</BaseAlertDialog.Title>
    <BaseAlertDialog.Description>You can't undo this action.</BaseAlertDialog.Description>
    <BaseAlertDialog.Close render={<Button />}>Cancel</BaseAlertDialog.Close>
    <BaseAlertDialog.Close render={<Button />} onClick={discard}>Discard</BaseAlertDialog.Close>
  </BaseAlertDialog.Popup>
</BaseAlertDialog>
```

| Part | Renders | Description |
|------|---------|-------------|
| `BaseAlertDialog` | nothing | Groups the parts and holds the open state |
| `BaseAlertDialog.Trigger` | `<button>` | Opens the alert dialog. `data-popup-open` while its alert dialog is open |
| `BaseAlertDialog.Popup` | `<div>` | Same as `BaseDialog.Popup` |
| `BaseAlertDialog.Title` | `<h2>` | Same as `BaseDialog.Title` |
| `BaseAlertDialog.Description` | `<p>` | Same as `BaseDialog.Description` |
| `BaseAlertDialog.Close` | `<button>` | Same as `BaseDialog.Close` |

`BaseAlertDialog` takes `BaseDialog`'s props except `modal` and `disablePointerDismissal`: `open`, `defaultOpen`, `onOpenChange`, `onOpenChangeComplete`, `handle` (an `AlertDialogHandle<Payload>`), `triggerId`, `defaultTriggerId` and `children` (parts, or a function of `{ payload }`).

Put it inside a `BaseDialog.Popup` to confirm something from a dialog: it stacks on top like a nested dialog.

#### `createAlertDialogHandle`

`createDialogHandle` for alert dialogs. It returns an `AlertDialogHandle<Payload>` with the same methods (`open`, `openWithPayload`, `close`, `isOpen`) and the same rules. Pass it to `BaseAlertDialog` and `BaseAlertDialog.Trigger`:

```tsx
import { BaseAlertDialog, createAlertDialogHandle } from "@omer-x/tailwind-ui-kit/dialog";

const removeAlert = createAlertDialogHandle<{ id: string, name: string }>();

<BaseAlertDialog.Trigger handle={removeAlert} payload={member} render={<Button />}>Remove</BaseAlertDialog.Trigger>

<BaseAlertDialog handle={removeAlert}>
  {({ payload }) => payload && (
    <BaseAlertDialog.Popup size="sm">
      <BaseAlertDialog.Title>Remove {payload.name}?</BaseAlertDialog.Title>
    </BaseAlertDialog.Popup>
  )}
</BaseAlertDialog>
```

### `@omer-x/tailwind-ui-kit/menu`

#### `BaseContextMenu`

A Base UI [`Context Menu`](https://base-ui.com/react/components/context-menu): a menu that opens at the pointer on right click or long press. `Popup` brings its portal and positioner, so a simple context menu needs no more than this:

```tsx
import { BaseContextMenu } from "@omer-x/tailwind-ui-kit/menu";

<BaseContextMenu>
  <BaseContextMenu.Trigger className="h-40 rounded border border-dashed">Right click here</BaseContextMenu.Trigger>
  <BaseContextMenu.Popup className="rounded-md border bg-white shadow-lg">
    <BaseContextMenu.Item className="data-highlighted:bg-neutral-100" onClick={reload}>Reload</BaseContextMenu.Item>
    <BaseContextMenu.Separator className="bg-neutral-200" />
    <BaseContextMenu.LinkItem className="data-highlighted:bg-neutral-100" href="/help">Help</BaseContextMenu.LinkItem>
  </BaseContextMenu.Popup>
</BaseContextMenu>
```

Like `BaseDialog`, the parts use dot notation, so build menus in a `"use client"` file. Every part except the root and `Trigger` is shared with `BaseMenu`, so one set of popup and item styles themes both.

| Part | Renders | Description |
|------|---------|-------------|
| `BaseContextMenu` | nothing | Groups the parts and holds the open state |
| `BaseContextMenu.Trigger` | `<div>` | The area that opens the menu on right click or long press. `data-popup-open` while the menu is open |
| `BaseContextMenu.Popup` | `<div>` | The menu, portaled and placed at the pointer (or next to its submenu trigger), with scale and fade transitions. Scrolls when taller than the viewport. Optional backdrop |
| `BaseContextMenu.Arrow` | `<div>` | An arrow pointing at the anchor, inside `Popup`. Draw it yourself |
| `BaseContextMenu.Item` | `<div>` | An action. Closes the menu when clicked (`closeOnClick`, default `true`) |
| `BaseContextMenu.LinkItem` | `<a>` | A link. Use `render` for your router's link. Doesn't close the menu (`closeOnClick`, default `false`) |
| `BaseContextMenu.Separator` | `<div>` | A `1px` line between items (`my-1 h-px`). Give it a color with `className` |
| `BaseContextMenu.Group` | `<div>` | Groups related items, labelled by the `GroupLabel` inside it |
| `BaseContextMenu.GroupLabel` | `<div>` | The group's name (`text-xs font-medium`) |
| `BaseContextMenu.RadioGroup` | `<div>` | Holds `RadioItem`s: `value` / `defaultValue`, `onValueChange(value, event)`, `disabled` |
| `BaseContextMenu.RadioItem` | `<div>` | An option of a `RadioGroup` (`value`) |
| `BaseContextMenu.CheckboxItem` | `<div>` | A toggle: `checked` / `defaultChecked`, `onCheckedChange(checked, event)` |
| `BaseContextMenu.Submenu` | nothing | Holds a `SubmenuTrigger` and a nested `Popup`. Takes `open` / `defaultOpen`, `onOpenChange`, `onOpenChangeComplete`, `disabled`, `loopFocus`, `highlightItemOnHover` and `closeParentOnEsc` |
| `BaseContextMenu.SubmenuTrigger` | `<div>` | The item that opens its submenu, on click or hover (`openOnHover`, `delay`, `closeDelay`). `icon` is shown at the end (e.g. a chevron), with `iconClassName` for its `<span>` |

Every part that renders an element takes `className` and `render`.

Items (`Item`, `LinkItem`, `SubmenuTrigger`, `CheckboxItem`, `RadioItem`) share one layout: `flex items-center gap-2 px-3 py-1.5 text-sm`, no outline, faded and inert while disabled. They take `label` (the text for keyboard text navigation), and the `<div>` ones take `disabled` and `nativeButton` (set it to `true` when `render` renders a `<button>`). Style the highlighted item with `data-highlighted:`.

`CheckboxItem` and `RadioItem` put their indicator in a first `1rem` column, so labels line up whether it shows or not. Indicator props:

| Prop | Type | Description |
|------|------|-------------|
| `indicator` | `ReactNode` | Shown when checked, e.g. a check mark or a dot. Nothing by default |
| `renderIndicator` | `RenderProp<"span", State>` | Style or replace the indicator's `<span>` |
| `keepIndicatorMounted` | `boolean` | Keeps the indicator in the DOM when unchecked, e.g. to animate it out |
| `closeOnClick` | `boolean` | Closes the menu when clicked. Default `false` |

`BaseContextMenu` props:

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `open` / `defaultOpen` | `boolean` | `false` | Controlled / initial open state |
| `onOpenChange` | `(open, event) => void` | | Called with the new state and the DOM event that changed it (`undefined` when changed from code) |
| `onOpenChangeComplete` | `(open) => void` | | Called after the open or close transition ends |
| `disabled` | `boolean` | `false` | Doesn't open, so the browser's own context menu shows |
| `loopFocus` | `boolean` | `true` | Arrow keys wrap from the last item to the first |
| `highlightItemOnHover` | `boolean` | `true` | Highlights items under the pointer. Turn it off to style `:hover` apart from `data-highlighted` |
| `orientation` | `"vertical" \| "horizontal"` | `"vertical"` | Which arrow keys move between items |

`BaseContextMenu.Popup` props:

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `side` / `align` | `MenuSide` / `MenuAlign` | at the pointer | Where the popup sits against its anchor (`"top"`, `"bottom"`, `"left"`, `"right"`, `"inline-start"`, `"inline-end"` / `"start"`, `"center"`, `"end"`). Submenus default to `"inline-end"` / `"start"` |
| `sideOffset` / `alignOffset` | `number \| MenuOffsetFunction` | | Offsets from the anchor, in pixels, or a function of the placement and sizes |
| `collisionPadding` | `number \| { top, right, bottom, left }` | `5` | Space kept from the viewport edges |
| `collisionBoundary` / `collisionAvoidance` | | `"clipping-ancestors"` | The area the popup stays inside, and how it avoids its edges (flip or shift) |
| `anchor` | `Element \| RefObject \| () => Element \| null` | the trigger | The element the popup is placed against |
| `disableAnchorTracking` | `boolean` | `false` | Stops following the anchor when it moves |
| `arrowPadding` | `number` | `5` | Minimum distance between an `Arrow` and the popup's corners |
| `sticky` | `boolean` | `false` | Stays in view while the anchor scrolls away |
| `positionMethod` | `"absolute" \| "fixed"` | `"absolute"` | Use `"fixed"` when the anchor is inside a fixed container |
| `positionerClassName` / `renderPositioner` | `string` / `RenderProp<"div", MenuPositionerState>` | | Style or replace the positioner, the `<div>` around the popup that places it (`z-50`) |
| `finalFocus` | `MenuFocusTarget` | `true` | The element focused on close: `true` (default), `false` (don't move focus), a ref, or a function of the interaction type |
| `container` | `HTMLElement \| ShadowRoot \| RefObject \| null` | `<body>` | Where the popup is portaled to |
| `keepMounted` | `boolean` | `false` | Keeps the popup in the DOM while closed |
| `backdrop` | `boolean` | `false` | Renders a transparent full-screen backdrop (`fixed inset-0`) behind the popup |
| `renderBackdrop` | `RenderProp<"div", MenuBackdropState>` | | Style or replace the backdrop. A `className` on the element wins over the kit's conflicting classes |
| `render` | `RenderProp<"div", MenuPopupState>` | | The state is `{ open, side, align, nested }` |

Data attributes: the popup has `data-open` / `data-closed`, `data-side`, `data-align`, `data-nested` (in a submenu) and `data-starting-style` / `data-ending-style` during transitions. Items have `data-highlighted` and `data-disabled`; checkbox and radio items and their indicators also have `data-checked` / `data-unchecked`.

**Submenus:** put a `Submenu` among the items, with a `SubmenuTrigger` and another `Popup` inside:

```tsx
<BaseContextMenu.Submenu>
  <BaseContextMenu.SubmenuTrigger icon={<ChevronRight />}>Share</BaseContextMenu.SubmenuTrigger>
  <BaseContextMenu.Popup className="rounded-md border bg-white shadow-lg">
    <BaseContextMenu.Item>Email</BaseContextMenu.Item>
  </BaseContextMenu.Popup>
</BaseContextMenu.Submenu>
```


#### `BaseMenu`

A Base UI [`Menu`](https://base-ui.com/react/components/menu): a list of actions opened from a button, with keyboard navigation, submenus, checkbox and radio items, and optional filtering. It uses the same `Popup`, `Arrow`, items, groups and submenus as `BaseContextMenu` (see above), so one set of styles themes both. A simple menu needs no more than this:

```tsx
import { BaseMenu } from "@omer-x/tailwind-ui-kit/menu";

<BaseMenu>
  <BaseMenu.Trigger render={<Button />}>Actions</BaseMenu.Trigger>
  <BaseMenu.Popup sideOffset={4} className="rounded-md border bg-white shadow-lg">
    <BaseMenu.Item className="data-highlighted:bg-neutral-100" onClick={edit}>Edit</BaseMenu.Item>
    <BaseMenu.Separator className="bg-neutral-200" />
    <BaseMenu.Item className="data-highlighted:bg-neutral-100" onClick={remove}>Delete</BaseMenu.Item>
  </BaseMenu.Popup>
</BaseMenu>
```

Parts besides the shared ones (`Popup`, `Arrow`, `Item`, `LinkItem`, `Separator`, `Group`, `GroupLabel`, `RadioGroup`, `RadioItem`, `CheckboxItem`, `Submenu`, `SubmenuTrigger`):

| Part | Renders | Description |
|------|---------|-------------|
| `BaseMenu` | nothing | Groups the parts and holds the open state |
| `BaseMenu.Trigger` | `<button>` | Opens the menu. `data-popup-open` while its menu is open. Takes `handle`, `payload`, `openOnHover` (also open on hover), `delay` / `closeDelay` (hover delays in ms, default `100` / `0`) and `nativeButton` |
| `BaseMenu.Input` | `<input>` | The search box of a `filterable` menu (`role="searchbox"`) |
| `BaseMenu.Clear` | `<button>` | Clears the search box. Only rendered while there's a query. A pointer shortcut: out of the tab order and `aria-hidden` |
| `BaseMenu.Empty` | `<div>` | Shown only when no item matches (`role="status"`). Not rendered otherwise |
| `BaseMenu.List` | `<div>` | Holds the items when the popup has other content too (the search box). Scrolls when the popup runs out of space (`min-h-0 flex-1 overflow-y-auto`) |
| `BaseMenu.Viewport` | `<div>` | Animates the content when one menu is opened by several triggers and its content depends on the trigger. `data-activation-direction`, `data-transitioning` |

The popup is placed below the trigger and centered by default (`side="bottom"`, `align="center"`).

`BaseMenu` props:

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `open` / `defaultOpen` | `boolean` | `false` | Controlled / initial open state |
| `onOpenChange` | `(open, event) => void` | | Called with the new state and the DOM event that changed it (`undefined` when changed from code) |
| `onOpenChangeComplete` | `(open) => void` | | Called after the open or close transition ends |
| `modal` | `boolean` | `true` | Locks page scroll and blocks outside pointer input while open. Menus opened by hover never are |
| `disabled` | `boolean` | `false` | |
| `loopFocus` | `boolean` | `true` | Arrow keys wrap from the last item to the first |
| `highlightItemOnHover` | `boolean` | `true` | Turn it off to style `:hover` apart from `data-highlighted` |
| `orientation` | `"vertical" \| "horizontal"` | `"vertical"` | Which arrow keys move between items |
| `onItemHighlighted` | `(item, { reason, label }) => void` | | The highlighted element (or `undefined`). `reason` is `"keyboard"`, `"pointer"` or `"none"` |
| `actionsRef` | `RefObject<MenuActions>` | | `actionsRef.current?.close()` |
| `handle` | `MenuHandle<Payload>` | | Connects triggers outside the menu and opens it from code (see below) |
| `triggerId` / `defaultTriggerId` | `string \| null` | | The trigger a controlled / initially open menu belongs to |
| `children` | `ReactNode \| ({ payload }) => ReactNode` | | The parts, or a function that gets the payload of the trigger that opened the menu |
| `filterable` | `boolean` | `false` | Adds filtering (see below) |

`Submenu` also takes `orientation`, `onItemHighlighted`, `actionsRef` and the filtering props.

**Router links.** `LinkItem` renders an `<a>`. Pass your router's link as `render`, and it gets the item's props and behavior:

```tsx
import Link from "next/link";

<BaseMenu.LinkItem render={<Link href="/settings" />}>Settings</BaseMenu.LinkItem>
```

**Filtering.** `filterable` (on `BaseMenu` or a `Submenu`) lets the user filter the items by typing in an `Input`. Put the items in a `List`; items that don't match are removed. The popup becomes a `role="dialog"` holding the search box and the `role="menu"` list. Make the popup a flex column (`flex flex-col`) so only the list scrolls:

```tsx
<BaseMenu filterable>
  <BaseMenu.Trigger render={<Button />}>Labels</BaseMenu.Trigger>
  <BaseMenu.Popup className="flex flex-col">
    <BaseMenu.Input aria-label="Search labels" placeholder="Search labels" />
    <BaseMenu.Empty className="py-1.5">No labels found</BaseMenu.Empty>
    <BaseMenu.List>
      {labels.map(label => <BaseMenu.CheckboxItem key={label}>{label}</BaseMenu.CheckboxItem>)}
    </BaseMenu.List>
  </BaseMenu.Popup>
</BaseMenu>
```

| Prop | Type | Description |
|------|------|-------------|
| `filter` | `(text, query) => boolean \| null` | Decides what matches, from the item's `label` (or text) and the trimmed query. Defaults to "contains", ignoring case, accents and punctuation. `null` shows every item (filter them yourself) |
| `autoHighlight` | `boolean \| "always"` | Highlights the first match while there's a query (`"always"`: also without one) |
| `locale` | `Intl.LocalesArgument` | Locale of the default filter |
| `query` / `defaultQuery` | `string` | The query, controlled / uncontrolled. It's cleared when the menu closes |
| `onQueryChange` | `(query, event) => void` | Called with the new query and the DOM event |

#### `createMenuHandle`

Opens one menu from triggers anywhere on the page, or from code. Each trigger can pass a `payload`, which the menu's function children receive:

```tsx
import { BaseMenu, createMenuHandle } from "@omer-x/tailwind-ui-kit/menu";

const rowMenu = createMenuHandle<{ id: string, name: string }>();

// triggers anywhere on the page
<BaseMenu.Trigger id={`row-${row.id}`} handle={rowMenu} payload={row} render={<Button />}>Options</BaseMenu.Trigger>

// one menu on the page
<BaseMenu handle={rowMenu}>
  {({ payload }) => payload && (
    <BaseMenu.Popup>
      <BaseMenu.Item onClick={() => rename(payload.id)}>Rename {payload.name}</BaseMenu.Item>
    </BaseMenu.Popup>
  )}
</BaseMenu>

// from code
rowMenu.open(`row-${id}`);
```

A `MenuHandle<Payload>` has `open(triggerId)`, `close()` and `isOpen`. Unlike the dialog handles, it has no `openWithPayload`: a menu is placed against its trigger, so `open` needs the `id` of a trigger with the same handle (it throws when there's none).

- Calls are **ignored while the menu isn't mounted**. Keep the `BaseMenu` with the handle rendered.
- Call them **from event handlers or effects, never during render**.

#### `BaseMenubar`

A Base UI [`Menubar`](https://base-ui.com/react/components/menubar): an application menu bar holding several `BaseMenu`s. Once one menu is open, hovering another trigger switches to its menu, and the arrow keys move between the triggers. `BaseMenu` is attached as `BaseMenubar.Menu`, so one import is enough:

```tsx
import { BaseMenubar } from "@omer-x/tailwind-ui-kit/menu";

<BaseMenubar className="gap-1 rounded-md border p-1">
  <BaseMenubar.Menu>
    <BaseMenubar.Menu.Trigger className="rounded px-3 py-1 data-popup-open:bg-neutral-200">File</BaseMenubar.Menu.Trigger>
    <BaseMenubar.Menu.Popup sideOffset={6} className="rounded-md border bg-white shadow-lg">
      <BaseMenubar.Menu.Item className="data-highlighted:bg-neutral-100" onClick={save}>Save</BaseMenubar.Menu.Item>
    </BaseMenubar.Menu.Popup>
  </BaseMenubar.Menu>
  <BaseMenubar.Menu>
    <BaseMenubar.Menu.Trigger className="rounded px-3 py-1 data-popup-open:bg-neutral-200">Edit</BaseMenubar.Menu.Trigger>
    <BaseMenubar.Menu.Popup sideOffset={6} className="rounded-md border bg-white shadow-lg">
      <BaseMenubar.Menu.Item className="data-highlighted:bg-neutral-100" onClick={undo}>Undo</BaseMenubar.Menu.Item>
    </BaseMenubar.Menu.Popup>
  </BaseMenubar.Menu>
</BaseMenubar>
```

`<BaseMenu>` inside a `<BaseMenubar>` works the same. Every menu part (`Popup`, items, submenus, …) behaves as described for `BaseMenu`, with these differences:

- Triggers are items of the menubar (`role="menuitem"`), with one tab stop for the whole bar.
- Popups open below a horizontal menubar's triggers and start-aligned (`side="bottom"`, `align="start"`), or beside a vertical one's.
- The menubar's `modal` and `disabled` apply to every menu in it. `BaseMenu`'s own `modal` is ignored there.

| Part | Renders | Description |
|------|---------|-------------|
| `BaseMenubar` | `<div>` | The bar (`role="menubar"`, `flex`, `flex-col` when vertical). `data-orientation`, `data-modal`, `data-has-submenu-open` (one of its menus is open) |
| `BaseMenubar.Menu` | nothing | `BaseMenu`, with all its parts (`BaseMenubar.Menu.Trigger`, `BaseMenubar.Menu.Popup`, …) |

`BaseMenubar` props:

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | The direction of the bar, and the arrow keys that move between its triggers |
| `modal` | `boolean` | `true` | Locks page scroll and blocks outside pointer input while a menu is open |
| `disabled` | `boolean` | `false` | Disables every menu (`data-disabled` on the triggers) |
| `loopFocus` | `boolean` | `true` | Arrow keys wrap from the last trigger to the first |
| `render` | `RenderProp<"div", MenubarState>` | | The state is `{ orientation, modal, hasSubmenuOpen }` |

### `@omer-x/tailwind-ui-kit/overlay`

#### `BaseTooltip`

A Base UI [`Tooltip`](https://base-ui.com/react/components/tooltip): a popup that shows a hint when its trigger is hovered or focused. `Popup` brings its portal and positioner, so a tooltip needs no more than this:

```tsx
import { BaseTooltip } from "@omer-x/tailwind-ui-kit/overlay";

<BaseTooltip>
  <BaseTooltip.Trigger render={<Button />}>Save</BaseTooltip.Trigger>
  <BaseTooltip.Popup className="rounded bg-neutral-900 px-2 py-1 text-xs text-white" sideOffset={8}>
    Saves your changes
    <BaseTooltip.Arrow className="size-2 rotate-45 bg-neutral-900 data-[side=top]:-bottom-1 data-[side=bottom]:-top-1" />
  </BaseTooltip.Popup>
</BaseTooltip>
```

The parts use dot notation, so build tooltips in a `"use client"` file. A tooltip is only a visual hint: it isn't announced to screen readers, so keep the trigger's accessible name (text or `aria-label`) meaningful without it.

| Part | Renders | Description |
|------|---------|-------------|
| `BaseTooltip` | nothing | Groups the parts and holds the open state |
| `BaseTooltip.Trigger` | `<button>` | Opens the tooltip on hover (after `delay`) or keyboard focus. `data-popup-open` while its tooltip is open, `data-trigger-disabled` when `disabled` |
| `BaseTooltip.Popup` | `<div>` | The tooltip, portaled and placed against the trigger, with scale and fade transitions (skipped while `data-instant`) |
| `BaseTooltip.Arrow` | `<div>` | An arrow pointing at the trigger, inside `Popup`. `data-side`, `data-align`, `data-uncentered`. Draw it yourself |
| `BaseTooltip.Viewport` | `<div>` | Animates the content when one tooltip is opened by several triggers and its content depends on the trigger. `data-activation-direction`, `data-transitioning` |
| `BaseTooltip.Provider` | nothing | The same component as [`TooltipProvider`](#tooltipprovider) |

`BaseTooltip` props:

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `open` / `defaultOpen` | `boolean` | `false` | Controlled / initial open state |
| `onOpenChange` | `(open, event) => void` | | Called with the new state and the DOM event that changed it (`undefined` when changed from code) |
| `onOpenChangeComplete` | `(open) => void` | | Called after the open or close transition ends |
| `disableHoverablePopup` | `boolean` | `false` | Closes the tooltip as soon as the pointer leaves the trigger, even onto the popup |
| `trackCursorAxis` | `"none" \| "x" \| "y" \| "both"` | `"none"` | Makes the popup follow the pointer along this axis |
| `disabled` | `boolean` | `false` | No trigger opens the tooltip |
| `actionsRef` | `RefObject<TooltipActions>` | | `actionsRef.current?.close()` |
| `handle` | `TooltipHandle<Payload>` | | Connects triggers outside the tooltip and opens it from code (see below) |
| `triggerId` / `defaultTriggerId` | `string \| null` | | The trigger a controlled / initially open tooltip belongs to |
| `children` | `ReactNode \| ({ payload }) => ReactNode` | | The parts, or a function that gets the payload of the trigger that opened the tooltip |

`BaseTooltip.Trigger` props:

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `delay` | `number` | `600` | The wait before opening on hover, in ms. Overrides `TooltipProvider`'s |
| `closeDelay` | `number` | `0` | The wait before closing, in ms. Overrides `TooltipProvider`'s |
| `closeOnClick` | `boolean` | `true` | Closes the tooltip when the trigger is clicked |
| `disabled` | `boolean` | `false` | Stops this trigger from opening the tooltip. The element stays enabled: to disable the button too, pass `disabled` to the `render` element |
| `handle` / `payload` | `TooltipHandle<Payload>` / `Payload` | | Connects a trigger outside its `BaseTooltip`, and the payload it passes (see below) |
| `render` | `RenderProp<"button", TooltipTriggerState>` | | The state is `{ open }`. Use it to render your themed button, or any other element |

`BaseTooltip.Popup` props:

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `side` / `align` | `TooltipSide` / `TooltipAlign` | `"top"` / `"center"` | Where the popup sits against the trigger (`"top"`, `"bottom"`, `"left"`, `"right"`, `"inline-start"`, `"inline-end"` / `"start"`, `"center"`, `"end"`). It flips when there's no room |
| `sideOffset` / `alignOffset` | `number \| TooltipOffsetFunction` | | Offsets from the anchor, in pixels, or a function of the placement and sizes |
| `collisionPadding` | `number \| { top, right, bottom, left }` | `5` | Space kept from the viewport edges |
| `collisionBoundary` / `collisionAvoidance` | | `"clipping-ancestors"` | The area the popup stays inside, and how it avoids its edges (flip or shift) |
| `anchor` | `Element \| RefObject \| () => Element \| null` | the trigger | The element the popup is placed against |
| `disableAnchorTracking` | `boolean` | `false` | Stops following the anchor when it moves |
| `arrowPadding` | `number` | `5` | Minimum distance between an `Arrow` and the popup's corners |
| `sticky` | `boolean` | `false` | Stays in view while the anchor scrolls away |
| `positionMethod` | `"absolute" \| "fixed"` | `"absolute"` | Use `"fixed"` when the anchor is inside a fixed container |
| `positionerClassName` / `renderPositioner` | `string` / `RenderProp<"div", TooltipPositionerState>` | | Style or replace the positioner, the `<div>` around the popup that places it (`z-50`) |
| `container` | `HTMLElement \| ShadowRoot \| RefObject \| null` | `<body>` | Where the popup is portaled to |
| `keepMounted` | `boolean` | `false` | Keeps the popup in the DOM while closed |
| `render` | `RenderProp<"div", TooltipPopupState>` | | The state is `{ open, side, align, instant }` |

Data attributes: the popup has `data-open` / `data-closed`, `data-side`, `data-align` and `data-starting-style` / `data-ending-style` during transitions. `data-instant` is set when the transition should be skipped: `"delay"` (another tooltip was just open), `"focus"` (opened by keyboard focus) or `"dismiss"` (closed by Escape or a click). The popup's own transition is turned off then (`data-instant:transition-none`).

#### `createTooltipHandle`

Opens one tooltip from triggers anywhere on the page, or from code. Each trigger can pass a `payload`, which the tooltip's function children receive:

```tsx
import { BaseTooltip, createTooltipHandle } from "@omer-x/tailwind-ui-kit/overlay";

const shortcutTooltip = createTooltipHandle<{ id: string, keys: string }>();

// triggers anywhere on the page
<BaseTooltip.Trigger id={`shortcut-${s.id}`} handle={shortcutTooltip} payload={s} render={<Button />}>{s.label}</BaseTooltip.Trigger>

// one tooltip on the page
<BaseTooltip handle={shortcutTooltip}>
  {({ payload }) => payload && (
    <BaseTooltip.Popup>{payload.keys}</BaseTooltip.Popup>
  )}
</BaseTooltip>

// from code
shortcutTooltip.open("shortcut-copy");
```

A `TooltipHandle<Payload>` has `open(triggerId)`, `close()` and `isOpen`. Like `MenuHandle`, it has no `openWithPayload`: a tooltip is placed against its trigger, so `open` needs the `id` of a trigger with the same handle.

- Calls are **ignored while the tooltip isn't mounted**. Keep the `BaseTooltip` with the handle rendered.
- Call them **from event handlers or effects, never during render**.

### `@omer-x/tailwind-ui-kit/providers`

#### `TooltipProvider`

Shares the hover delay between the tooltips inside it: once one tooltip is shown, the next one opens instantly. Place it once around your app (or a toolbar) in a `"use client"` file. It renders no element and is also available as `BaseTooltip.Provider`.

```tsx
import { TooltipProvider } from "@omer-x/tailwind-ui-kit/providers";

<TooltipProvider delay={300}>{children}</TooltipProvider>
```

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `delay` | `number` | `600` | The wait before opening a tooltip on hover, in ms. A trigger's own `delay` wins |
| `closeDelay` | `number` | `0` | The wait before closing a tooltip, in ms. A trigger's own `closeDelay` wins |
| `timeout` | `number` | `400` | A tooltip opened within this time after another one closed opens without a delay, in ms |

#### `ToastProvider`

Holds the toasts of the app (or a part of it). [`useToast`](#usetoast) and [`BaseToast.Viewport`](#basetoast) work inside it. Renders no element and is also available as `BaseToast.Provider`.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `timeout` | `number` | `5000` | Milliseconds before a toast closes by itself. `0` keeps toasts open until they are closed |
| `limit` | `number` | `3` | The most toasts shown at once. Older ones get `data-limited`, and the kit hides them |
| `manager` | `ToastManager` | | Shows the toasts of a [`createToastManager`](#createtoastmanager) manager |

### `@omer-x/tailwind-ui-kit/navigation`

#### `BaseTabs`

A Base UI [`Tabs`](https://base-ui.com/react/components/tabs): switch between related panels on one page. A tab and its panel share a `value`:

```tsx
import { BaseTabs } from "@omer-x/tailwind-ui-kit/navigation";

<BaseTabs defaultValue="overview">
  <BaseTabs.List className="gap-1">
    <BaseTabs.Tab value="overview" className="rounded-md px-4 py-2 data-active:text-white">Overview</BaseTabs.Tab>
    <BaseTabs.Tab value="details" className="rounded-md px-4 py-2 data-active:text-white">Details</BaseTabs.Tab>
    <BaseTabs.Indicator className="rounded-md bg-blue-600" />
  </BaseTabs.List>
  <BaseTabs.Panel value="overview" className="p-4">The overview.</BaseTabs.Panel>
  <BaseTabs.Panel value="details" className="p-4">The details.</BaseTabs.Panel>
</BaseTabs>
```

The parts are reached with dot notation (`BaseTabs.Tab`), which only works in client components. Build tabs in a `"use client"` file, e.g. your app's themed wrapper.

| Part | Renders | Description |
|------|---------|-------------|
| `BaseTabs` | `<div>` | Groups the list and the panels and holds the active tab. A flex row while vertical |
| `BaseTabs.List` | `<div role="tablist">` | Groups the tabs. A `relative`, `isolate` flex row (a column while vertical), so the indicator is placed inside it |
| `BaseTabs.Tab` | `<button role="tab">` | Activates its panel. An `inline-flex` row with a focus outline |
| `BaseTabs.Indicator` | `<span>` | Optional. Put it inside the list: it covers the active tab, behind the tabs (`-z-10`), and moves with a transition. Make it an underline with `top-auto bottom-0 h-0.5`. Hidden until the active tab is measured |
| `BaseTabs.Panel` | `<div role="tabpanel">` | The content shown while the tab with the same `value` is active. Focusable, with a focus outline |

Every part takes `className` and `render`.

`BaseTabs` props:

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` / `defaultValue` | `Value \| null` | the first enabled tab | Controlled / initial value of the active tab. `null` activates none |
| `onValueChange` | `(value, event) => void` | | Called with the active tab's value and the DOM event that activated it. Uncontrolled tabs also call it with no event when they pick a tab themselves: at first without `defaultValue`, or when the active tab is disabled or removed (`null` when no enabled tab is left) |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | The direction of the list and of the arrow keys |
| `render` | `RenderProp<"div", TabsState>` | | The state is `{ orientation, tabActivationDirection }` |

`BaseTabs.List` props:

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `activateOnFocus` | `boolean` | `false` | Activates a tab as soon as the arrow keys focus it. Otherwise <kbd>Enter</kbd> or <kbd>Space</kbd> activates it |
| `loopFocus` | `boolean` | `true` | Moves focus from the last tab back to the first with the arrow keys (and the other way) |
| `render` | `RenderProp<"div", TabsState>` | | |

`BaseTabs.Tab` props:

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` | `unknown` | required | Identifies the tab and links it to its panel |
| `disabled` | `boolean` | `false` | Ignores user interaction. Without `defaultValue`, a disabled first tab isn't picked (set `defaultValue` when you render on the server) |
| `render` | `RenderProp<"button", TabsTabState>` | | The state adds `active` and `disabled` |
| `nativeButton` | `boolean` | `true` | Set to `false` when `render` doesn't render a `<button>` |

`BaseTabs.Indicator` takes `renderBeforeHydration` (shows it before React hydrates, after server rendering) and `render` (`RenderProp<"span", TabsIndicatorState>`, adding `activeTabPosition` and `activeTabSize`). The active tab's box is in the CSS variables `--active-tab-left`, `--active-tab-right`, `--active-tab-top`, `--active-tab-bottom`, `--active-tab-width` and `--active-tab-height`.

`BaseTabs.Panel` props:

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` | `unknown` | required | Shows the panel while the tab with the same `value` is active |
| `keepMounted` | `boolean` | `false` | Keeps the panel in the DOM, hidden, while its tab is inactive |
| `render` | `RenderProp<"div", TabsPanelState>` | | The state adds `hidden` and `transitionStatus` |

Data attributes: every part has `data-orientation` and `data-activation-direction` (`left`, `right`, `up`, `down` or `none`: where the active tab moved). The active tab has `data-active`, a disabled one `data-disabled`. Panels have `data-index`, `data-hidden` while inactive (with `keepMounted`), and `data-starting-style` / `data-ending-style` during their transition.

### `@omer-x/tailwind-ui-kit/disclosure`

#### `BaseAccordion`

A Base UI [`Accordion`](https://base-ui.com/react/components/accordion): collapsible panels with headings. `Trigger` brings the heading around it, so each item needs three parts:

```tsx
import { BaseAccordion } from "@omer-x/tailwind-ui-kit/disclosure";

<BaseAccordion className="rounded-md border">
  <BaseAccordion.Item value="shipping" className="border-b last:border-b-0">
    <BaseAccordion.Trigger className="px-5 py-4 data-panel-open:bg-blue-50" icon={<ChevronDown />} iconClassName="in-data-panel-open:rotate-180">
      Shipping
    </BaseAccordion.Trigger>
    <BaseAccordion.Panel>
      <div className="px-5 py-4">Orders ship within two days.</div>
    </BaseAccordion.Panel>
  </BaseAccordion.Item>
</BaseAccordion>
```

The parts are reached with dot notation (`BaseAccordion.Item`), which only works in client components. Build accordions in a `"use client"` file, e.g. your app's themed wrapper.

| Part | Renders | Description |
|------|---------|-------------|
| `BaseAccordion` | `<div>` | Groups the items and holds which ones are open |
| `BaseAccordion.Item` | `<div>` | Groups a trigger with its panel |
| `BaseAccordion.Trigger` | `<h3>` around a `<button>` | The heading that labels the panel, and the button that opens and closes it. A full-width flex row (`justify-between`) with a focus outline |
| `BaseAccordion.Panel` | `<div>` | The item's content, with a height transition (shared with Collapsible). **Put padding on an element inside it**, so it can shrink to zero |

Every part takes `className` and `render`.

`BaseAccordion` props:

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` / `defaultValue` | `Value[]` | `[]` | Controlled / initial values of the open items |
| `onValueChange` | `(value, event) => void` | | Called with the open items' values and the DOM event that changed them (`undefined` when changed from code) |
| `multiple` | `boolean` | `false` | Lets several items be open at once |
| `disabled` | `boolean` | `false` | Ignores user interaction on every item |
| `keepMounted` | `boolean` | `false` | Keeps closed panels in the DOM |
| `hiddenUntilFound` | `boolean` | `false` | Keeps closed panels hidden with `hidden="until-found"`, so the browser's page search finds and opens them. Overrides `keepMounted` |
| `render` | `RenderProp<"div", AccordionState>` | | The state is `{ value, disabled }` |

`BaseAccordion.Item` props:

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` | `unknown` | generated | Identifies the item in the accordion's `value` |
| `disabled` | `boolean` | `false` | Ignores user interaction on this item |
| `onOpenChange` | `(open, event) => void` | | Called with the item's new state and the DOM event |
| `render` | `RenderProp<"div", AccordionItemState>` | | The state is `{ open, disabled, index }` |

`BaseAccordion.Trigger` props:

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `icon` | `ReactNode` | | Shown after the text, in a `<span>` with a transform transition. Nothing is rendered without it |
| `iconClassName` | `string` | | Classes for the icon's `<span>`, e.g. `in-data-panel-open:rotate-180` |
| `headerClassName` | `string` | | Classes for the heading |
| `renderHeader` | `RenderProp<"h3", AccordionItemState>` | | Replaces the heading, e.g. `<h2 />` for another level |
| `render` | `RenderProp<"button", AccordionItemState>` | | Replaces the button |
| `nativeButton` | `boolean` | `true` | Set to `false` when `render` doesn't render a `<button>` |

`BaseAccordion.Panel` takes `keepMounted` and `hiddenUntilFound` (overriding the accordion's) and `render` (`RenderProp<"div", AccordionPanelState>`, the item's state plus `transitionStatus`).

Data attributes: the item, heading and panel have `data-open` and `data-index`. The trigger has `data-panel-open`. Disabled parts have `data-disabled`. The panel has `data-starting-style` / `data-ending-style` during its transition.

#### `BaseCollapsible`

A Base UI [`Collapsible`](https://base-ui.com/react/components/collapsible): a panel shown or hidden by a button.

```tsx
import { BaseCollapsible } from "@omer-x/tailwind-ui-kit/disclosure";

<BaseCollapsible>
  <BaseCollapsible.Trigger className="rounded-md px-3 py-1.5" icon={<ChevronDown />} iconClassName="in-data-panel-open:rotate-180">
    Recovery keys
  </BaseCollapsible.Trigger>
  <BaseCollapsible.Panel>
    <div className="p-4">alien-bean-pasta</div>
  </BaseCollapsible.Panel>
</BaseCollapsible>
```

Like `BaseAccordion`, the parts use dot notation, so build collapsibles in a `"use client"` file.

| Part | Renders | Description |
|------|---------|-------------|
| `BaseCollapsible` | `<div>` | Groups the trigger with the panel and holds whether it is open |
| `BaseCollapsible.Trigger` | `<button>` | Opens and closes the panel. An inline flex row with a focus outline |
| `BaseCollapsible.Panel` | `<div>` | The content, with a height transition (shared with Accordion). **Put padding on an element inside it**, so it can shrink to zero |

Every part takes `className` and `render`.

`BaseCollapsible` props:

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `open` / `defaultOpen` | `boolean` | `false` | Controlled / initial state of the panel |
| `onOpenChange` | `(open, event) => void` | | Called with the new state and the DOM event that changed it (`undefined` when changed from code) |
| `disabled` | `boolean` | `false` | Ignores user interaction |
| `render` | `RenderProp<"div", CollapsibleState>` | | The state is `{ open, disabled }` |

`BaseCollapsible.Trigger` props:

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `icon` | `ReactNode` | | Shown after the text, in a `<span>` with a transform transition. Nothing is rendered without it |
| `iconClassName` | `string` | | Classes for the icon's `<span>`, e.g. `in-data-panel-open:rotate-180` |
| `render` | `RenderProp<"button", CollapsibleState>` | | Replaces the button |
| `nativeButton` | `boolean` | `true` | Set to `false` when `render` doesn't render a `<button>` |

`BaseCollapsible.Panel` props:

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `keepMounted` | `boolean` | `false` | Keeps the closed panel in the DOM |
| `hiddenUntilFound` | `boolean` | `false` | Keeps the closed panel hidden with `hidden="until-found"`, so the browser's page search finds and opens it. Overrides `keepMounted` |
| `render` | `RenderProp<"div", CollapsiblePanelState>` | | The state is `{ open, disabled, transitionStatus }` |

Data attributes: the root and panel have `data-open` / `data-closed`. The trigger has `data-panel-open`. Disabled parts have `data-disabled`. The panel has `data-starting-style` / `data-ending-style` during its transition.

### `@omer-x/tailwind-ui-kit/display`

#### `BaseAvatar`

A Base UI [`Avatar`](https://base-ui.com/react/components/avatar): a profile picture with a fallback (initials or an icon) shown while it is missing, loading or broken.

```tsx
import { BaseAvatar } from "@omer-x/tailwind-ui-kit/display";

<BaseAvatar size="sm" className="bg-neutral-200 font-medium">
  <BaseAvatar.Image src={user.photoUrl} alt={user.name} />
  <BaseAvatar.Fallback>{initials}</BaseAvatar.Fallback>
</BaseAvatar>
```

The parts are reached with dot notation (`BaseAvatar.Image`), which only works in client components. Build avatars in a `"use client"` file, e.g. your app's themed wrapper.

| Part | Renders | Description |
|------|---------|-------------|
| `BaseAvatar` | `<span>` | A round, centered, `overflow-hidden` box of the given size. Make it square with `className="rounded-md"` |
| `BaseAvatar.Image` | `<img>` | The picture, covering the box (`size-full object-cover`). Rendered only once it has loaded |
| `BaseAvatar.Fallback` | `<span>` | Fills the box and centers its content. Rendered until the image has loaded |

Every part takes `className` and `render`.

`BaseAvatar` props:

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `size` | `"lg" \| "md" \| "sm" \| "xs"` | `"md"` | `size-12 text-lg` / `size-10 text-base` / `size-8 text-sm` / `size-6 text-xs` |
| `render` | `RenderProp<"span", AvatarState>` | | The state is `{ imageLoadingStatus }`: `"idle"`, `"loading"`, `"loaded"` or `"error"` |

`BaseAvatar.Image` props:

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `onLoadingStatusChange` | `(status) => void` | | Called when the image starts loading, loads or fails |
| `keepMounted` | `boolean` | `false` | Keeps the `<img>` in the DOM and loads it in place instead of preloading it. Use it for `loading="lazy"` or an optimized image component (`render={<NextImage … />}`). Hide it until it loads with `data-loading:invisible data-error:hidden` |
| `render` | `RenderProp<"img", AvatarImageState>` | | The avatar's state plus `transitionStatus` |

`BaseAvatar.Fallback` props:

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `delay` | `number` | `0` | Milliseconds to wait before showing, so a fast image doesn't flash it |
| `render` | `RenderProp<"span", AvatarState>` | | |

Data attributes: the image has `data-starting-style` / `data-ending-style` while it appears and disappears, so it can fade in (`transition-opacity data-starting-style:opacity-0`). With `keepMounted`, it has `data-loading` while loading and `data-error` when it failed.

#### `BaseMeter`

A Base UI [`Meter`](https://base-ui.com/react/components/meter): a graphical display of a numeric value within a known range, like disk usage or battery level. It renders a `<div role="meter">` with the label and the value on top and the track below (`flex flex-wrap`). For a task's completion, use a progress bar instead.

```tsx
import { BaseMeter } from "@omer-x/tailwind-ui-kit/display";

<BaseMeter
  value={usedGb}
  max={quotaGb}
  label="Storage used"
  showValue
  trackClassName="bg-neutral-200"
  indicatorClassName="bg-blue-600"
/>
```

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` | `number` | | The current value, clamped to `min`…`max` |
| `min` / `max` | `number` | `0` / `100` | The range |
| `format` | `Intl.NumberFormatOptions` | | How the value is formatted. Without it, it is shown as a percentage of the range |
| `locale` | `Intl.LocalesArgument` | runtime locale | The locale used to format the value |
| `getAriaValueText` | `(formattedValue, value) => string` | | What screen readers announce for the value |
| `label` | `ReactNode` | | The visible name. It labels the meter. Without it, nothing is rendered for it: use `aria-label` |
| `labelClassName` | `string` | | Classes for the label `<span>` (default `grow`) |
| `renderLabel` | `RenderProp<"span", MeterState>` | | Render another element for the label |
| `showValue` | `boolean \| (formattedValue, value) => ReactNode` | `false` | Shows the value as text next to the label. A function shows something else, e.g. `` (f) => `${f} of 5 kWh` `` |
| `valueClassName` | `string` | | Classes for the value `<span>` (default `ms-auto tabular-nums`). It is `aria-hidden`: screen readers read the meter's value |
| `renderValue` | `RenderProp<"span", MeterState>` | | Render another element for the value |
| `size` | `"lg" \| "md" \| "sm" \| "xs"` | `"md"` | The track's height: `h-3` / `h-2` / `h-1.5` / `h-1` |
| `trackClassName` | `string` | | Classes for the track `<div>` (default `relative block w-full overflow-hidden rounded-full`) |
| `renderTrack` | `RenderProp<"div", MeterState>` | | Render another element for the track |
| `indicatorClassName` | `string` | | Classes for the indicator `<div>`, the filled part. Its width is set inline and transitions (`transition-[width] duration-500`) |
| `renderIndicator` | `RenderProp<"div", MeterState>` | | Render another element for the indicator |
| `children` | `ReactNode` | | Lays out the parts yourself (see below). The built-in label, value and track aren't rendered then |
| `className` | `string` | | Classes for the root `<div>` |
| `render` | `RenderProp<"div", MeterState>` | | Render another element for the root |
| …rest | | | `<div>` props |

To place the parts yourself, e.g. the value inside the track, pass them as children. Dot notation only works in client components.

```tsx
<BaseMeter value={24}>
  <BaseMeter.Label className="sr-only">Upload quota</BaseMeter.Label>
  <BaseMeter.Track className="h-5 bg-neutral-200">
    <BaseMeter.Indicator className="bg-blue-600" />
    <BaseMeter.Value className="absolute inset-0 flex items-center justify-center" />
  </BaseMeter.Track>
</BaseMeter>
```

| Part | Renders | Props |
|------|---------|-------|
| `BaseMeter.Label` | `<span>` | `className`, `render` |
| `BaseMeter.Track` | `<div>` | `size`, `className`, `render` |
| `BaseMeter.Indicator` | `<div>` | `className`, `render` |
| `BaseMeter.Value` | `<span>` | `className`, `render`, `children?: (formattedValue, value) => ReactNode` |

Render functions get `MeterState`, which is empty for now. The meter sets no data attributes: style value ranges in your wrapper (e.g. pick the indicator color from `value`).

### `@omer-x/tailwind-ui-kit/feedback`

#### `BaseToast`

A Base UI [`Toast`](https://base-ui.com/react/components/toast): short notifications that stack in a corner of the screen and close by themselves. Toasts live in a [`ToastProvider`](#toastprovider), are created with [`useToast`](#usetoast) (or a [`createToastManager`](#createtoastmanager) manager outside React) and are shown by one `BaseToast.Viewport`, which renders each toast with your parts.

Theme it once, next to the provider:

```tsx
// src/components/Toasts.tsx
"use client";
import { BaseToast } from "@omer-x/tailwind-ui-kit/feedback";
import { ToastProvider } from "@omer-x/tailwind-ui-kit/providers";
import type { ReactNode } from "react";

const Toasts = ({ children }: { children: ReactNode }) => (
  <ToastProvider>
    {children}
    <BaseToast.Viewport>
      {toast => (
        <BaseToast
          toast={toast}
          className="rounded-md border bg-white p-4 shadow-lg data-[type=error]:border-red-300 data-[type=error]:bg-red-50"
        >
          <BaseToast.Content className="pr-6">
            <BaseToast.Title className="font-semibold" />
            <BaseToast.Description className="text-neutral-600" />
            <BaseToast.Action className="mt-2 rounded border px-2 py-1 text-xs" />
            <BaseToast.Close aria-label="Close" className="absolute top-2 right-2"><XIcon /></BaseToast.Close>
          </BaseToast.Content>
        </BaseToast>
      )}
    </BaseToast.Viewport>
  </ToastProvider>
);

export default Toasts;
```

Then show toasts from any client component inside it:

```tsx
const { add } = useToast();

add({ title: "Saved", description: "Your changes were saved.", type: "success" });
```

| Part | Renders | Description |
|------|---------|-------------|
| `BaseToast.Viewport` | `<div>` | The region the toasts are shown in (`role="region"`, `aria-label="Notifications"`: pass your own `aria-label` to translate it), with its portal. Fixed to the bottom right corner (`fixed right-4 bottom-4 w-80`); move it with `className`. F6 moves focus into it. `data-expanded` while hovered or focused |
| `BaseToast` | `<div>` | One toast (`role="dialog"`, or `"alertdialog"` for `priority: "high"`), named by its title and described by its description. In the viewport, toasts stack from the bottom: the newest in front, older ones peeking behind it, all of them spread out while the viewport is expanded. It can be swiped away. An anchored toast is placed next to its anchor instead (see below) |
| `BaseToast.Content` | `<div>` | The toast's content. Hidden (`data-behind`) while the toast is behind another one in a collapsed stack |
| `BaseToast.Title` | `<h2>` | Shows the toast's `title` unless it has children. Renders nothing when both are empty |
| `BaseToast.Description` | `<p>` | Shows the toast's `description` unless it has children. Renders nothing when both are empty |
| `BaseToast.Action` | `<button>` | Gets the toast's `actionProps` (`children`, `onClick`, …). Renders nothing without children |
| `BaseToast.Close` | `<button>` | Closes the toast. Give it an `aria-label` when its content is an icon. It is `aria-hidden` until the viewport is expanded or focus is inside the toast |
| `BaseToast.Arrow` | `<div>` | Points at an anchored toast's anchor. Size and draw it with `className` or `children`. `data-side`, `data-align`, `data-uncentered` |

Every part takes `className` and `render`.

`BaseToast.Viewport` props:

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `children` | `(toast: ToastObject<Data>) => ReactNode` | | Renders one toast, usually a `BaseToast` (no `key` needed) |
| `container` | `HTMLElement \| ShadowRoot \| RefObject \| null` | `<body>` | Where the viewport is portaled to |
| `render` | `RenderProp<"div", ToastViewportState>` | | The state is `{ expanded }` |

`BaseToast` props:

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `toast` | `ToastObject` | | The toast to show, from the viewport's children function |
| `swipeDirection` | `ToastSwipeDirection \| ToastSwipeDirection[]` | `["down", "right"]` | The directions (`"up"`, `"down"`, `"left"`, `"right"`) it can be swiped to close it. Anchored toasts can't be swiped |
| `positionerClassName` | `string` | | Classes for an anchored toast's positioner, the `<div>` that places it (`z-50`) |
| `renderPositioner` | `RenderProp<"div", ToastPositionerState>` | | The state is `{ side, align, anchorHidden }` |
| `render` | `RenderProp<"div", ToastState>` | | The state is `{ transitionStatus, expanded, limited, type, swiping, swipeDirection }` |

`Title`, `Description`, `Action` and `Close` render functions get `{ type }`. `Action` and `Close` take `nativeButton={false}` when `render` isn't a `<button>`.

Data attributes: every part except the viewport and the arrow has `data-type` (the toast's `type`). `BaseToast` also has `data-expanded`, `data-limited` (over the provider's `limit`; the kit hides it), `data-swiping`, `data-swipe-direction` and `data-starting-style` / `data-ending-style` during its transitions. `BaseToast.Content` has `data-expanded` and `data-behind`.

**Types.** `type` is any string, set as `data-type`. The kit defines no type names: style yours with `data-[type=…]:` variants. Form messages fit as they are: `add({ type: m.type, description: m.text })` for each message of [`useFormMessages`](#useformmessages) (`"error"` or `"warning"`).

**Anchored toasts.** A toast created with `positionerProps.anchor` is wrapped in a positioner and placed against that element, like a tooltip that closes by itself (e.g. "Copied" next to a copy button). It fades and scales in instead of stacking. Put a `BaseToast.Arrow` in it to point at the anchor:

```tsx
add({ title: "Copied", positionerProps: { anchor: buttonRef.current, side: "top", sideOffset: 8 } });
```

`positionerProps` (`ToastPositionerOptions`) takes `anchor`, `side` (`"top"`), `align` (`"center"`), `sideOffset` (`0`), `alignOffset` (`0`), `collisionPadding` (`5`), `arrowPadding` (`5`), `sticky`, `positionMethod` (`"absolute"`) and `disableAnchorTracking`. Anchored and stacked toasts usually get separate providers (and viewports) so they don't share a stack and a `limit`.

#### `useToast`

Shows, updates and closes the toasts of the surrounding `ToastProvider`. Pass a type for your toasts' custom `data`: `useToast<{ icon: string }>()`.

```ts
const { toasts, add, update, close, promise } = useToast();

const id = add({ title: "Uploading…", timeout: 0 });
update(id, { title: "Uploaded", type: "success", timeout: 5000 });
close(id); // or close() for every toast

await promise(upload(file), {
  loading: "Uploading…", // a string is a shortcut for { description }
  success: result => ({ title: "Uploaded", description: result.name, type: "success" }),
  error: error => ({ title: "Upload failed", type: "error" }),
});
```

`add` options (`ToastOptions`):

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `title` | `ReactNode` | | |
| `description` | `ReactNode` | | |
| `type` | `string` | | Set as `data-type` |
| `timeout` | `number` | the provider's | Milliseconds before it closes by itself. `0` keeps it open. Timers pause while the viewport is hovered or focused, or the window loses focus |
| `priority` | `"low" \| "high"` | `"low"` | Announced politely, or urgently (`role="alertdialog"`) |
| `id` | `string` | generated | Adding a toast with an existing `id` updates it in place and restarts its timer |
| `actionProps` | `ComponentProps<"button">` | | Props of `BaseToast.Action` |
| `data` | `Data` | | Your own data, e.g. to pick an icon in the viewport |
| `onClose` | `() => void` | | Called when it starts closing |
| `onRemove` | `() => void` | | Called when it is removed, after its exit transition |
| `positionerProps` | `ToastPositionerOptions` | | Anchors the toast to an element |

`toasts` (`ToastObject[]`, newest first) are the shown toasts, with their `id`. `BaseToast.Viewport` already renders them; use it to show a count, for example.

#### `createToastManager`

Creates a toast manager (`ToastManager`, with `add`, `update`, `close` and `promise` as in `useToast`) for code outside React, such as a fetch wrapper. Give it to a provider, which shows its toasts. Calls are ignored while no provider uses it.

```ts
// src/toasts.ts
export const toastManager = createToastManager();

// anywhere
toastManager.add({ title: "Session expired", type: "error" });
```

```tsx
<ToastProvider manager={toastManager}>…</ToastProvider>
```

`useToast` inside that provider manages the same toasts.

### `@omer-x/tailwind-ui-kit/layout`

#### `BaseSeparator`

A Base UI [`Separator`](https://base-ui.com/react/components/separator): a `1px` line between blocks that screen readers announce. Renders a `<div>` with `role="separator"`, `aria-orientation` and `data-orientation`. It has no color: give it one with `className`.

```tsx
import { BaseSeparator } from "@omer-x/tailwind-ui-kit/layout";

<BaseSeparator className="bg-neutral-300" />

<nav className="flex items-center gap-3">
  <a href="/">Home</a>
  <BaseSeparator orientation="vertical" className="h-4 bg-neutral-300" />
  <a href="/pricing">Pricing</a>
</nav>
```

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | Horizontal: `h-px w-full`. Vertical: `w-px self-stretch` (the height of its flex row; set a height with `className` otherwise) |
| `render` | `RenderProp<"div", SeparatorState>` | | The state is `{ orientation }`. E.g. `render={<hr />}` (add `border-0`: Tailwind's preflight gives `<hr>` a top border) |

Style each orientation with `data-[orientation=vertical]:…`.

#### `Container`

Tailwind's `container`, centered with horizontal padding (`container mx-auto px-3`). Accepts all `<div>` props.

### `@omer-x/tailwind-ui-kit/page`

#### `Pagination`

Pagination inside a `<nav>`. It shows previous/next arrows, the first and last pages, `siblings` pages on each side of the current one, and ellipses for gaps. It only decides which pages to show: **your app builds each link**, so typed routes stay type-safe.

| Prop | Type | Description |
|------|------|-------------|
| `totalItems` | `number` | Total number of items |
| `itemsPerPage` | `number` | Items per page |
| `currentPage` | `number` | Current page, starting at 1 |
| `siblings` | `number` | Pages shown on each side of the current one. Default `2`. `0` gives `« 1 … [50] … 100 »` |
| `renderLink` | `(page: number, props: PaginationLinkProps) => ReactElement` | Builds the link to `page`. Spread `props` (`children`, `aria-current="page"` on the current page, `aria-label` on the arrows) onto it. It can also be a `<button onClick>` for pagination without URLs |
| `renderButton` | render prop | Renders a disabled arrow (a disabled `<button>`) |
| `renderEllipsis` | render prop | Renders an ellipsis (a `<span aria-hidden>`) |
| `aria-label` | `string` | The navigation's label. Default `"Pagination"` |
| `previousLabel` / `nextLabel` | `string` | The arrows' accessible names. Default `"Previous page"` / `"Next page"` |
| `previousContent` / `nextContent` | `ReactNode` | The arrows' content, e.g. icons. Default `«` / `»` |
| `className` | `string` | Classes for the `<nav>`. Default `flex gap-3` |
| …rest | `<nav>` props | |

Style the current page with `aria-[current=page]:`.

```tsx
import { Link } from "@/i18n/navigation";

<Pagination
  totalItems={total}
  itemsPerPage={20}
  currentPage={page}
  renderLink={(page, props) => (
    <Link {...props} href={{ pathname: "/products", query: { ...searchParams, page } }} className="px-3 py-1 aria-[current=page]:font-bold" />
  )}
  renderButton={<button className="px-3 py-1 disabled:opacity-50" />}
  renderEllipsis={<span className="px-3 py-1" />}
/>
```

#### `usePagination`

The logic behind `Pagination`, for a completely custom layout. It holds no state, so it also works in server components.

```tsx
const items = usePagination({ totalItems, itemsPerPage, currentPage, siblings: 1 });
// [
//   { type: "previous", page: 9, disabled: false },
//   { type: "page", page: 1, current: false },
//   { type: "ellipsis" },
//   { type: "page", page: 10, current: true },
//   …
//   { type: "next", page: 11, disabled: false },
// ]
```

### `@omer-x/tailwind-ui-kit/table`

#### `TableCell`

A `<td>` that accepts all `<td>` props (`colSpan`, `rowSpan`, `title`, event handlers, …).

| Prop | Type | Description |
|------|------|-------------|
| `overflow` | `"wrap" \| "truncate"` | `"wrap"` (default) is a normal `<td>`. `"truncate"` keeps the content on one line and cuts it with an ellipsis instead of widening the column. Exposed as `data-overflow`. |

```tsx
<tr>
  <TableCell overflow="truncate" className="max-w-48">{product.description}</TableCell>
  <TableCell overflow={expanded ? "wrap" : "truncate"}>{product.notes}</TableCell>
</tr>
```

#### `Tdx` (deprecated)

Use `<TableCell overflow="truncate">` instead. `Tdx` is kept as an alias for it and accepts the same `<td>` props.

### `@omer-x/tailwind-ui-kit/elements`

Bare HTML elements whose only addition is a `render` prop (`RenderProp<Tag>`): `JustAnchor` (`<a>`), `JustButton` (`<button>`), `JustDiv` (`<div>`), `JustInput` (`<input>`) and `JustSpan` (`<span>`). They take all props of their element and add no styles.

```tsx
import { JustDiv } from "@omer-x/tailwind-ui-kit/elements";

<JustDiv className="p-4" render={<section />}>…</JustDiv>
```

### `@omer-x/tailwind-ui-kit/hooks`

#### `useRipples`

The ripple effect of `BaseButton` and `BaseToggle`, for your own clickable elements. Returns `[handleClick, ripples]`: call `handleClick` from `onClick` and render `ripples` inside the element.

- The element needs `relative` (the ripples are positioned absolutely and clipped to its rounded corners).
- Ripples use `bg-current`, so they follow the text color. They start from the center on keyboard clicks and are hidden when the user prefers reduced motion.
- It imports a CSS module (see [Setup](#2-your-bundler-must-support-css-modules)).

```tsx
import { useRipples } from "@omer-x/tailwind-ui-kit/hooks";

const Chip = ({ children, onClick, ...props }: ComponentProps<"button">) => {
  const [handleRipple, ripples] = useRipples();
  return (
    <button
      {...props}
      className="relative rounded-full px-3 py-1"
      onClick={event => { handleRipple(event); onClick?.(event); }}
    >
      {children}
      {ripples}
    </button>
  );
};
```

### `@omer-x/tailwind-ui-kit/utils`

Helpers for building your own components on the kit, so you never import Base UI.

#### `RenderProp`

The type of every `render` and `render*` prop: `RenderProp<Tag, State>` is an element, or a function `(props, state) => ReactElement`. `props` are the props of `Tag` (spread them onto your element) and `state` is the component's state (`object` when it has none).

#### `useRender`

Renders an element that can be replaced through a `render` prop, with your props merged into it.

| Option | Type | Description |
|--------|------|-------------|
| `defaultTagName` | `keyof JSX.IntrinsicElements` | The element rendered when `render` is missing |
| `render` | `RenderProp<Tag, State>` | The `render` prop of your component |
| `props` | props of `Tag` | Merged into the rendered element |
| `state` | `State` | Passed to a `render` function, and set as data attributes (`{ active: true }` becomes `data-active`) |

```tsx
import { type RenderProp, useRender } from "@omer-x/tailwind-ui-kit/utils";

type BadgeProps = ComponentProps<"span"> & {
  render?: RenderProp<"span">,
};

const Badge = ({ render, className, ...props }: BadgeProps) => useRender({
  defaultTagName: "span",
  render,
  props: { ...props, className: cn("rounded px-2 text-xs", className) },
});
```

#### `mergeProps`

Merges props for one element, later ones winning. Event handlers are all called (later ones first), `className`s are joined and `style`s are merged. `ref` is not merged.

```tsx
useRender({ defaultTagName: "div", render, props: mergeProps<"div">({ className: "p-4", onClick: track }, props) });
```

#### `cn` (deprecated)

Kept for backward compatibility. Import from the [`cn`](https://www.npmjs.com/package/cn) package directly instead:

```ts
import { cn } from "cn";
```

## Development

```sh
npm run dev     # Storybook on http://localhost:3000
npm test        # Vitest with coverage: unit tests and every story (headless Chromium)
npm run lint
npm run build   # tsdown → dist/
```

Contributor and agent guidelines live in [`AGENTS.md`](./AGENTS.md) and [`ai/`](./ai).

## License

MIT
