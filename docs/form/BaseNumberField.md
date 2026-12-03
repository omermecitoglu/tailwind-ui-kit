# `BaseNumberField`

Import from `@omer-x/tailwind-ui-kit/form`. See the [README](../../README.md) for setup, theming and the other components.

A Base UI [`Number Field`](https://base-ui.com/react/components/number-field): a text input for a number with increment and decrement buttons, and optionally a scrub area (drag the label to change the value). It renders a `<div>` with the label on top and a row below: the decrement button, the input and the increment button. The input takes `BaseInput`'s sizes, and the buttons are squares as tall as it.

Keyboard: arrows step by `step` (Shift: `largeStep`, Alt: `smallStep`), Home / End jump to `min` / `max`. The buttons step repeatedly while held, and are disabled at the bounds.

```tsx
import { BaseNumberField } from "@omer-x/tailwind-ui-kit/form";

<BaseNumberField.Root
  label="Quantity"
  defaultValue={1}
  min={1}
  decrementIcon={<MinusIcon />}
  incrementIcon={<PlusIcon />}
  groupClassName="rounded-md border border-neutral-300 focus-within:border-blue-500"
  inputClassName="w-20 rounded-none border-x border-neutral-300 text-center focus:outline-none"
  decrementClassName="rounded-none rounded-s-md bg-neutral-100"
  incrementClassName="rounded-none rounded-e-md bg-neutral-100"
/>
```

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` / `defaultValue` | `number \| null` / `number` | | The value, controlled / uncontrolled. `null` is an empty input |
| `onValueChange` | `(value, event) => void` | | Called on every change with the new value (`null` when emptied) and the DOM event |
| `onValueCommitted` | `(value, event) => void` | | Called with the final value: on blur after typing, on release after scrubbing or pressing a button, right away for keys and the wheel |
| `min` / `max` | `number` | | The bounds. Stepping clamps to them |
| `step` | `number \| "any"` | `1` | The step of the buttons, arrow keys and scrubbing. `"any"` turns off step validation |
| `smallStep` / `largeStep` | `number` | `0.1` / `10` | The step while Alt / Shift is held |
| `snapOnStep` | `boolean` | `false` | Snaps the value to a multiple of the step when stepping |
| `allowOutOfRange` | `boolean` | `false` | Typed values may go past the bounds, so the browser flags them on submit |
| `allowWheelScrub` | `boolean` | `false` | The mouse wheel changes the value while the input is focused and hovered |
| `format` | `Intl.NumberFormatOptions` | | How the value is formatted in the input (e.g. a currency) |
| `locale` | `Intl.LocalesArgument` | runtime locale | The locale used to format and parse the value |
| `required`, `disabled`, `readOnly` | `boolean` | | |
| `name`, `form` | `string` | | Form props. A hidden `<input type="number">` submits the value. Inside `BaseFormField`, the field's `name` is used |
| `id` | `string` | generated with a `label` | The input's `id` |
| `inputRef` | `Ref<HTMLInputElement>` | | A ref to the hidden input |
| `size` | `"lg" \| "md" \| "sm" \| "xs"` | `"md"` | `BaseInput`'s sizes. The buttons are `size-12` / `9` / `8` / `7` |
| `label` | `ReactNode` | | A `<label>` above the input. Not needed inside `BaseFormField`, whose `label` names the input |
| `labelClassName` / `renderLabel` | `string` / `RenderProp<"label">` | | Style or replace the label |
| `scrubbable` | `boolean` | `false` | Wraps the label in a scrub area: dragging it changes the value |
| `scrubDirection` | `"horizontal" \| "vertical"` | `"horizontal"` | The pointer movement that scrubs |
| `pixelSensitivity` | `number` | `2` | Pixels of movement per step while scrubbing |
| `teleportDistance` | `number` | | How far the pointer may move from the scrub area's center before it wraps around |
| `scrubAreaClassName` / `renderScrubArea` | `string` / `RenderProp<"span", NumberFieldState>` | | Style or replace the scrub area `<span>` (default `select-none` and a resize cursor) |
| `scrubCursor` | `ReactNode` | | Shown instead of the system cursor while scrubbing with a mouse (Pointer Lock; never in Safari). Nothing is shown when missing |
| `scrubCursorClassName` / `renderScrubCursor` | `string` / `RenderProp<"span", NumberFieldState>` | | Style or replace the cursor `<span>`. Base UI positions it (fixed, in a portal) |
| `groupClassName` / `renderGroup` | `string` / `RenderProp<"div", NumberFieldState>` | | Style or replace the group `<div>` around the buttons and the input (default `flex items-stretch`) |
| `inputClassName` / `renderInput` | `string` / `RenderProp<"input", NumberFieldState>` | | Style or replace the `<input>` (`BaseInput`'s classes plus `min-w-0 tabular-nums`) |
| `placeholder`, `aria-label`, `aria-labelledby` | `string` | | Go to the input. Name it with `aria-label` when there's no label |
| `decrementIcon` / `incrementIcon` | `ReactNode` | | The buttons' content. Nothing when missing; the buttons are still named "Decrease" / "Increase" |
| `decrementClassName` / `renderDecrement` | `string` / `RenderProp<"button", NumberFieldState>` | | Style or replace the decrement `<button>` |
| `incrementClassName` / `renderIncrement` | `string` / `RenderProp<"button", NumberFieldState>` | | Style or replace the increment `<button>` |
| `hideButtons` | `boolean` | `false` | Renders the input alone |
| `children` | `ReactNode` | | Lays out the parts yourself (see below). The built-in label, buttons and input aren't rendered then |
| `className` | `string` | | Classes for the root `<div>` (default `flex flex-col items-start gap-1`) |
| `render` | `RenderProp<"div", NumberFieldState>` | | Render another element for the root |
| …rest | | | `<div>` props |

To place the parts yourself, pass them as children. Dot notation works in server components too; function props still need a client component.

```tsx
<BaseNumberField.Root defaultValue={5}>
  <BaseNumberField.ScrubArea>
    <label htmlFor="amount">Amount</label>
    <BaseNumberField.ScrubAreaCursor><ArrowsIcon /></BaseNumberField.ScrubAreaCursor>
  </BaseNumberField.ScrubArea>
  <BaseNumberField.Group className="rounded-md border border-neutral-300">
    <BaseNumberField.Input id="amount" size="sm" className="w-20" />
    <div className="flex flex-col">
      <BaseNumberField.Increment className="h-4 w-6 rounded-none"><ChevronUpIcon /></BaseNumberField.Increment>
      <BaseNumberField.Decrement className="h-4 w-6 rounded-none"><ChevronDownIcon /></BaseNumberField.Decrement>
    </div>
  </BaseNumberField.Group>
</BaseNumberField.Root>
```

| Part | Renders | Props |
|------|---------|-------|
| `BaseNumberField.Group` | `<div>` | `className`, `render` |
| `BaseNumberField.Input` | `<input>` | `size`, `className`, `render`, `<input>` props |
| `BaseNumberField.Increment` / `.Decrement` | `<button>` | `size`, `nativeButton` (set `false` when `render` isn't a `<button>`), `className`, `render`, `<button>` props |
| `BaseNumberField.ScrubArea` | `<span>` | `direction`, `pixelSensitivity`, `teleportDistance`, `className`, `render` |
| `BaseNumberField.ScrubAreaCursor` | `<span>` in a portal, only while scrubbing | `className`, `render` |

Render functions get `NumberFieldState`: `{ value, inputValue, required, disabled, readOnly, scrubbing, touched, dirty, valid, filled, focused }`. Every part sets `data-disabled`, `data-readonly`, `data-required` and `data-scrubbing`; inside `BaseFormField` also `data-valid` / `data-invalid`, `data-touched`, `data-dirty`, `data-filled` and `data-focused`.

**In a form.** Put it in `BaseFormField`'s `children`. The field gives it its `name`, label, server errors and `data-invalid`, and `onlyDirty` sees its value (`defaultValues` holds a number). Read the bounds from the schema:

```tsx
<BaseFormField name="guests" label="Guests" schema={z.coerce.number().int().min(1).max(12)}>
  {constraints => (
    <BaseNumberField.Root
      defaultValue={1}
      min={Number(constraints.min)}
      max={Number(constraints.max)}
      required={constraints.required}
    />
  )}
</BaseFormField>
```
