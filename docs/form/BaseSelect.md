# `BaseSelect`

Import from `@omer-x/tailwind-ui-kit/form`. See the [README](../../README.md) for setup, theming and the other components.

A Base UI [`Select`](https://base-ui.com/react/components/select): choose a predefined value from a dropdown. Like a native `<select>`, the popup opens over the trigger with the selected item on top of the value. A simple one:

```tsx
import { BaseSelect } from "@omer-x/tailwind-ui-kit/form";

const fruits = { apple: "Apple", banana: "Banana", cherry: "Cherry" };

<BaseSelect.Root items={fruits}>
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
</BaseSelect.Root>
```

The parts are reached with dot notation, which works in server components too. Function props (render functions, handlers such as `onValueChange`) can only be passed from a client component, e.g. your app's themed wrapper.

| Part | Renders | Description |
|------|---------|-------------|
| `BaseSelect.Root` | a hidden `<input>` | Groups the parts and holds the value. The hidden input carries the value for the form |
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

`BaseSelect.Root` props. Their type is exported as `BaseSelectProps<Value, Multiple>`, for your themed wrapper's props:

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
| `renderPositioner` | Style or replace the element that positions the popup (`z-50`). A `className` on the element wins over the kit's conflicting classes, e.g. `<div className="z-40" />` |
| `container` | Portal target (default `<body>`) |
| `backdrop`, `renderBackdrop` | Renders a `fixed inset-0` backdrop (off by default) |
| `arrow`, `renderArrow`, `arrowPadding` | An arrow pointing at the trigger. Rendered when `arrow` (its content, e.g. an `<svg>`) or `renderArrow` is given. Only shows while the popup is beside the trigger |
| `finalFocus` | The element focused when the popup closes. Defaults to the trigger |

**Several values.** With `multiple`, the value is an array. Render it in `.Value` with a function:

```tsx
<BaseSelect.Root multiple items={fruits}>
  <BaseSelect.Trigger>
    <BaseSelect.Value placeholder="Pick fruits">
      {(values: string[]) => values.map(value => fruits[value]).join(", ")}
    </BaseSelect.Value>
  </BaseSelect.Trigger>
  …
</BaseSelect.Root>
```

**In a form.** Put it in `BaseFormField`'s `children`. The field gives it its `name`, label, validation, server errors and `data-invalid`, and `onlyDirty` sees its value (`defaultValues` holds the item values, an array with `multiple`). `BaseForm` never resets the form after a submit (#4), so the select keeps its value. Only `required` is checked in the browser; other schema rules are checked by the server:

```tsx
<BaseFormField name="fruit" label="Fruit" schema={Schema.shape.fruit}>
  {constraints => (
    <BaseSelect.Root items={fruits} required={constraints.required}>
      …
    </BaseSelect.Root>
  )}
</BaseFormField>
```
