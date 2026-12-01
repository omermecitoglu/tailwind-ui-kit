# `BaseOTPField`

Import from `@omer-x/tailwind-ui-kit/form`. See the [README](../../README.md) for setup, theming and the other components.

A Base UI [`OTP Field`](https://base-ui.com/react/components/otp-field): a one-time code input with one slot per character. It renders a `<div>` with `role="group"`, the label on top and the slots in a row below. Each slot is a square as tall as `BaseInput` of the same size. A hidden input submits the whole code.

Typing moves to the next slot, Backspace clears and moves back, and pasting fills the slots from the focused one. The first slot gets `autocomplete="one-time-code"`, so browsers and phones can fill in a code they received.

```tsx
import { BaseOTPField } from "@omer-x/tailwind-ui-kit/form";

<BaseOTPField
  length={6}
  label="Verification code"
  groupSize={3}
  separator="–"
  onValueComplete={code => verify(code)}
  inputClassName="border border-neutral-300 focus:border-blue-500 focus:outline-none data-invalid:border-red-600"
/>
```

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `length` | `number` | required | The number of slots |
| `value` / `defaultValue` | `string` | | The code, controlled / uncontrolled |
| `onValueChange` | `(value, event) => void` | | Called on every change with the new code and the DOM event |
| `onValueComplete` | `(value, event) => void` | | Called when every slot is filled, or a full code is pasted again. Runs right before `autoSubmit` submits |
| `onValueInvalid` | `(value, event) => void` | | Called with the typed or pasted text when some of its characters are rejected |
| `validationType` | `"numeric" \| "alpha" \| "alphanumeric" \| "none"` | `"numeric"` | Which characters the slots accept |
| `normalizeValue` | `(value: string) => string` | | Changes the value after filtering, e.g. `value => value.toUpperCase()`. Running it twice must give the same result |
| `mask` | `boolean` | `false` | Hides the characters like a password (`type="password"` slots) |
| `inputMode` | `string` | `"numeric"` for numeric codes, `"text"` otherwise | The virtual keyboard hint |
| `autoSubmit` | `boolean` | `false` | Submits the owning form when every slot is filled |
| `autoComplete` | `string` | `"one-time-code"` | The first slot's `autocomplete` |
| `required`, `disabled`, `readOnly` | `boolean` | | |
| `name`, `form` | `string` | | Form props, set on the hidden input. Inside `BaseFormField`, the field's `name` is used |
| `id` | `string` | generated with a `label` | The first slot's `id`. The others get `{id}-2`, `{id}-3`, … |
| `size` | `"lg" \| "md" \| "sm" \| "xs"` | `"md"` | `BaseInput`'s sizes. The slots are `size-12` / `9` / `8` / `7` |
| `label` | `ReactNode` | | A `<label>` above the slots, naming the first slot. Not needed inside `BaseFormField`, whose `label` names the field |
| `labelClassName` / `renderLabel` | `string` / `RenderProp<"label">` | | Style or replace the label |
| `getSlotLabel` | `(index, length) => string` | ``(i, n) => `Character ${i + 1} of ${n}` `` | Names the slots after the first one. Set it to translate the names |
| `slotsClassName` / `renderSlots` | `string` / `RenderProp<"div">` | | Style or replace the `<div>` holding the slots (default `flex items-center gap-2`) |
| `inputClassName` / `renderInput` | `string` / `RenderProp<"input", OTPFieldInputState>` | | Style or replace every slot `<input>` (`BaseInput`'s corners and focus outline, plus `p-0 text-center tabular-nums`) |
| `groupSize` | `number` | | Splits the slots into groups of this many, with a separator between them |
| `separator` | `ReactNode` | | The separator's content, e.g. `–` |
| `separatorClassName` / `renderSeparator` | `string` / `RenderProp<"div", SeparatorState>` | | Style or replace the separator `<div>` (default `shrink-0 self-center select-none`) |
| `children` | `ReactNode` | | Lays out the parts yourself (see below). The built-in label and slots aren't rendered then |
| `className` | `string` | | Classes for the root `<div>` (default `flex flex-col items-start gap-1`) |
| `render` | `RenderProp<"div", OTPFieldState>` | | Render another element for the root |
| …rest | | | `<div>` props |

To place the parts yourself, pass them as children. Every `BaseOTPField.Input` is a slot, in order. Name the first one with a `<label>` (Base UI ignores `aria-label` on it) and the others with `aria-label`. Dot notation only works in client components.

```tsx
<BaseOTPField length={4} className="flex-row items-center gap-1.5">
  <label htmlFor="pin">PIN</label>
  <BaseOTPField.Input id="pin" size="sm" />
  <BaseOTPField.Input size="sm" aria-label="PIN digit 2" />
  <BaseOTPField.Separator className="h-0.5 w-3 bg-neutral-300" />
  <BaseOTPField.Input size="sm" aria-label="PIN digit 3" />
  <BaseOTPField.Input size="sm" aria-label="PIN digit 4" />
</BaseOTPField>
```

| Part | Renders | Props |
|------|---------|-------|
| `BaseOTPField.Input` | `<input>` | `size`, `className`, `render`, `<input>` props |
| `BaseOTPField.Separator` | `<div role="separator">` | `orientation`, `className`, `render` |

The root's render function gets `OTPFieldState`: `{ value, length, complete, required, disabled, readOnly, touched, dirty, valid, filled, focused }`. Slots get `OTPFieldInputState`: the same, plus `index`, and `value` / `filled` for that slot only.

The root and the slots set `data-complete` (every slot filled), `data-filled` (on the root: any slot; on a slot: that one), `data-focused`, `data-disabled`, `data-readonly` and `data-required`; inside `BaseFormField` also `data-valid` / `data-invalid`, `data-touched` and `data-dirty`.

**In a form.** Put it in `BaseFormField`'s `children`. The field gives it its `name`, label, server errors and `data-invalid`, and the browser checks `required` and the full length (a `pattern` on the hidden input). Use `.min()` / `.max()` in the schema: `zod-to-form-constraints` makes a string `required` only from a minimum, not from `.length()`.

```tsx
<BaseFormField name="code" label="Code" schema={z.string().min(6).max(6)}>
  {constraints => <BaseOTPField length={6} required={constraints.required} />}
</BaseFormField>
```
