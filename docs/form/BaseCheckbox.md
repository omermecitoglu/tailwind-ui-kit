# `BaseCheckbox`

Import from `@omer-x/tailwind-ui-kit/form`. See the [README](../../README.md) for setup, theming and the other components.

A Base UI [`Checkbox`](https://base-ui.com/react/components/checkbox) with its label. Like `BaseSwitch`, it submits `"true"` / `"false"` by default, so its value always appears in form data, also inside `BaseForm`.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `label` | `ReactNode` | | Text next to the checkbox, inside a `<label>` that wraps both. Without it, `aria-label` or `aria-labelledby` is required |
| `labelClassName` | `string` | | Classes for the `<label>` around the checkbox and its text (default `flex items-center gap-2 text-sm font-normal` and a pointer cursor while enabled). Only with `label` |
| `icon` | `ReactNode` | | Shown inside the box when checked. The kit bundles none |
| `indeterminateIcon` | `ReactNode` | `icon` | Shown inside the box when indeterminate |
| `renderIndicator` | `RenderProp<"span", CheckboxState>` | | Style the indicator that holds the icon |
| `keepIndicatorMounted` | `boolean` | `false` | Keep the indicator in the DOM when unchecked (e.g. to animate it out) |
| `indeterminate` | `boolean` | `false` | Show the mixed state (`aria-checked="mixed"`). It doesn't change `checked` |
| `parent` | `boolean` | `false` | Make it the "select all" checkbox of a `BaseCheckboxGroup` with `allValues`. It checks or clears the whole group, is indeterminate when only some are checked, and isn't submitted |
| `value` | `string` | `"true"` | Submitted when checked |
| `uncheckedValue` | `string` | `"false"` | Submitted when unchecked. Not used inside a [`BaseCheckboxGroup`](./BaseCheckboxGroup.md): there, unchecked boxes submit nothing |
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

**Labelled from elsewhere.** When the visible name lives in another element, e.g. a table cell next to the box, leave out `label` and point at it with `aria-labelledby` (or give an `aria-label`). Then the box renders alone, with no `<label>` around it:

```tsx
<td><Checkbox aria-labelledby={`promo-${item.id}`} /></td>
<td id={`promo-${item.id}`}>{item.name}</td>
```

**Typing a wrapper.** The props type is exported as `BaseCheckboxProps`. It is a union (with `label` / with `aria-label` or `aria-labelledby`), so omit props with [`DistributiveOmit`](../utils/DistributiveOmit.md), not `Omit`:

```tsx
"use client";
import { BaseCheckbox, type BaseCheckboxProps } from "@omer-x/tailwind-ui-kit/form";
import { type DistributiveOmit } from "@omer-x/tailwind-ui-kit/utils";

const Checkbox = (props: DistributiveOmit<BaseCheckboxProps, "icon">) => <BaseCheckbox {...props} icon={<CheckIcon />} />;
```
