# `BaseCombobox`

Import from `@omer-x/tailwind-ui-kit/form`. See the [README](../../README.md) for setup, theming and the other components.

A Base UI [`Combobox`](https://base-ui.com/react/components/combobox): an input that filters a list of predefined items, where the value is the chosen item (or items, with `multiple`). Unlike `BaseAutocomplete`, the typed text is only a query. The items can be grouped, and `onCreate` offers to create the typed text when it matches no item.

```tsx
import { BaseCombobox } from "@omer-x/tailwind-ui-kit/form";

<BaseCombobox.Root items={fruits} itemToStringLabel={fruit => fruit.name} isItemEqualToValue={(a, b) => a.id === b.id}>
  <BaseCombobox.Input aria-label="Fruit" className="border border-neutral-300" />
  <BaseCombobox.Popup sideOffset={4} className="rounded-md bg-white py-1 shadow-lg">
    <BaseCombobox.Empty className="px-3 not-empty:py-1.5">No fruits found</BaseCombobox.Empty>
    <BaseCombobox.List>
      {(fruit: Fruit) => (
        <BaseCombobox.Item key={fruit.id} value={fruit} className="px-3 py-1.5 data-highlighted:bg-blue-600">
          <BaseCombobox.ItemIndicator aria-hidden>✓</BaseCombobox.ItemIndicator>
          {fruit.name}
        </BaseCombobox.Item>
      )}
    </BaseCombobox.List>
  </BaseCombobox.Popup>
</BaseCombobox.Root>
```

The parts are reached with dot notation, which works in server components too. Function props (render functions, handlers such as `onValueChange`) can only be passed from a client component, e.g. your app's themed wrapper.

| Part | Renders | Description |
|------|---------|-------------|
| `BaseCombobox.Root` | nothing | Groups the parts, holds the value and filters `items`. Renders a hidden input for the form |
| `.Label` | `<div>` | Names the `.Trigger`, for a combobox whose control is the trigger (e.g. a filter input inside the popup). When `.Input` is the control, it can't name it: Base UI warns in the console. Use `BaseFormField`'s `label`, `BaseField.Label` or a native `<label>` instead |
| `.Input` | `<input>` | The text input. Takes `size` (`"lg" \| "md" \| "sm" \| "xs"`, default `"md"`), the same sizes as `BaseInput` |
| `.InputGroup` | `<div>` | Optional. Wraps the input with a trigger and a clear button (`relative flex items-center`). The popup is placed against it |
| `.Trigger` | `<button>` | Opens the popup. `data-popup-open` while it's open, `data-placeholder` while nothing is selected |
| `.Icon` | `<span>` | A decorative icon, hidden from assistive technology. Bring your own icon as children |
| `.Clear` | `<button>` | Clears the value and the input. Only rendered while there's something to clear (`keepMounted` keeps it) |
| `.Value` | nothing | The selected item's label, or a function of the value (an array with `multiple`). `placeholder` while nothing is selected |
| `.Chips` | `<div>` | Holds the chips of a `multiple` combobox and its input (`flex flex-wrap items-center`). Arrow keys move between them |
| `.Chip` | `<div>` | A selected item (`inline-flex items-center`). Backspace / Delete removes it. `data-disabled` |
| `.ChipRemove` | `<button>` | Removes its chip. Bring your own icon and an `aria-label` |
| `.Popup` | `<div>` | The floating container, portaled and positioned. As wide as the input, never taller than the space left (max `24rem`), with scale and fade transitions |
| `.Status` | `<div>` | A live region for screen readers ("Loading…", "12 results") |
| `.Empty` | `<div>` | Its children show only when no item matches. Always rendered (it's a live region): style it with `not-empty:` / `empty:` |
| `.List` | `<div>` | The scrollable list. Children can be a function that renders each filtered item (or group). `data-empty` when nothing matches. `createItem` is the "create" option (see below) |
| `.Item` | `<div>` | An option (`flex items-center gap-2`). `value` is the item. `data-highlighted`, `data-selected`, `data-disabled` |
| `.ItemIndicator` | `<span>` | Marks a selected item. Only rendered while selected (`keepMounted` keeps it: hide it with `not-data-selected:invisible`) |
| `.CreateItem` | `<div>` | The "create" option, laid out like `Item`. Children are a node or a function of the typed text |
| `.Group` | `<div>` | A group of items. Pass the group's `items` to use `.Collection` inside |
| `.GroupLabel` | `<div>` | Names a group |
| `.Collection` | nothing | Renders the filtered items of the surrounding group with a function |
| `.Separator` | `<div>` | A `role="separator"` line, with `data-orientation` |
| `.Row` | `<div>` | A row of items when the root has `grid` |

Every part takes `className` and a `render` prop. Render functions get the part's state (`ComboboxInputState`, `ComboboxTriggerState`, `ComboboxItemState`, `AutocompletePopupState`, …), which is also set as data attributes: `data-open`, `data-popup-side`, `data-list-empty`, `data-highlighted`, `data-selected`, `data-side`, `data-starting-style`, … The input, input group and trigger also carry the field's state (`data-invalid`, `data-dirty`, `data-touched`, `data-filled`, `data-focused`). `Input`, `Icon`, `Popup`, `Status`, `Empty`, `Group`, `GroupLabel`, `Collection` and `Row` are the same parts as `BaseAutocomplete`'s, with the same props and state types.

`BaseCombobox.Root` props. Their type is exported as `BaseComboboxProps<Item, Multiple>`, for your themed wrapper's props:

| Prop | Type | Description |
|------|------|-------------|
| `items` | `Item[] \| { items: Item[] }[]` | The items, flat or in groups. Filtered by the input and passed to `List`'s function children |
| `filteredItems` | same as `items` | Items you filtered yourself, shown instead |
| `filter` | `(item, query, itemToString?) => boolean \| null` | Decides what matches. `null` turns filtering off. Defaults to a case-insensitive "contains" |
| `limit` | `number` | Shows at most this many matches |
| `multiple` | `boolean` | Selects several items. The value is then an array |
| `value` / `defaultValue` | `Item \| Item[] \| null` | The selected item(s), controlled / uncontrolled |
| `onValueChange` | `(value, event) => void` | Called with the new value and the DOM event (none when changed from code) |
| `inputValue` / `defaultInputValue` | `string` | The input's text, controlled / uncontrolled. You rarely need it: with a single value, the text follows `value` even when your code sets it (e.g. a barcode scan), replacing a half-typed query |
| `onInputValueChange` | `(text, event) => void` | Called with the input's new text |
| `onCreate` | `(query) => void` | Offers a "create" option while the text matches no item (see below) |
| `itemToStringLabel` | `(item) => string` | Text shown in the input. `{ value, label }` objects use `label` without it |
| `itemToStringValue` | `(item) => string` | Text submitted with the form. `{ value, label }` objects use `value` without it |
| `isItemEqualToValue` | `(item, value) => boolean` | Matches items to the value, e.g. objects by id. Defaults to `Object.is` |
| `open` / `defaultOpen` | `boolean` | The popup's state |
| `onOpenChange` | `(open, event) => void` | Called with the new state and the DOM event |
| `onOpenChangeComplete` | `(open) => void` | Called after the transition ends |
| `openOnInputClick` | `boolean` | Default `true`. Opens the popup on click |
| `autoHighlight` | `boolean` | Highlights the first match while typing |
| `highlightItemOnHover` | `boolean` | Default `true`. `false` lets `:hover` and `data-highlighted` differ |
| `onItemHighlighted` | `(item, { reason, index }) => void` | `reason` is `"keyboard"`, `"pointer"` or `"none"` |
| `loopFocus` | `boolean` | Default `true`. Arrow keys wrap around the list |
| `grid` | `boolean` | Items in `Row`s, navigated with all four arrow keys |
| `inline` | `boolean` | Renders the list in place, without a popup. Use with `open` |
| `modal` | `boolean` | Locks page scroll and outside pointer input while open |
| `virtualized` | `boolean` | For lists rendered by a virtualizer (give each item its `index`) |
| `locale` | `Intl.LocalesArgument` | Locale of the default filter |
| `name`, `form`, `id`, `autoComplete`, `required`, `disabled`, `readOnly` | | Form props. Inside `BaseFormField`, the field's `name` is used |
| `inputRef` | `Ref<HTMLInputElement>` | The hidden input that holds the value for the form |
| `actionsRef` | `RefObject<ComboboxActions>` | `actionsRef.current?.close()` |

`BaseCombobox.Popup` takes the same props as [`BaseAutocomplete.Popup`](BaseAutocomplete.md): placement (`side`, `align`, offsets, collision handling), `renderPositioner` (the positioner is `z-50`; e.g. `<div className="z-40" />` to change it), `container`, `keepMounted`, `backdrop`, `arrow` and `finalFocus`.

**Groups.** Pass groups as `items`. `List` renders each group, `Collection` its filtered items:

```tsx
<BaseCombobox.Root items={[{ label: "Fruits", items: fruits }, { label: "Vegetables", items: vegetables }]}>
  …
  <BaseCombobox.List>
    {(group: FoodGroup) => (
      <BaseCombobox.Group key={group.label} items={group.items}>
        <BaseCombobox.GroupLabel>{group.label}</BaseCombobox.GroupLabel>
        <BaseCombobox.Collection>
          {(food: Food) => <BaseCombobox.Item key={food.value} value={food}>{food.label}</BaseCombobox.Item>}
        </BaseCombobox.Collection>
      </BaseCombobox.Group>
    )}
  </BaseCombobox.List>
</BaseCombobox.Root>
```

**Creatable.** With `onCreate`, the list ends with a "create" option while the trimmed text matches no item's label (case-insensitive). With grouped items, it comes in a group of its own. Choosing it, by click or Enter, calls `onCreate(text)`. It never becomes the value and is never submitted: add the new item to `items` and select it yourself. Style it through `List`'s `createItem` (default: an unstyled `CreateItem` showing the text). `List` needs function children for it:

```tsx
<BaseCombobox.Root items={items} value={value} onValueChange={setValue} onCreate={name => {
  const fruit = { id: crypto.randomUUID(), name };
  setItems([...items, fruit]);
  setValue(fruit);
}}>
  …
  <BaseCombobox.List
    createItem={(
      <BaseCombobox.CreateItem className="px-3 py-1.5 data-highlighted:bg-blue-600">
        {query => `Create "${query}"`}
      </BaseCombobox.CreateItem>
    )}
  >
    {(fruit: Fruit) => …}
  </BaseCombobox.List>
</BaseCombobox.Root>
```

**Multiple.** With `multiple`, the value is an array. Show it as chips with `Value` inside `Chips`:

```tsx
<BaseCombobox.Root items={fruits} multiple>
  <BaseCombobox.Chips className="gap-1 rounded-md border p-1">
    <BaseCombobox.Value>
      {(selected: Fruit[]) => selected.map(fruit => (
        <BaseCombobox.Chip key={fruit.id} className="gap-1 rounded bg-neutral-100 px-2">
          {fruit.name}
          <BaseCombobox.ChipRemove aria-label={`Remove ${fruit.name}`}>×</BaseCombobox.ChipRemove>
        </BaseCombobox.Chip>
      ))}
    </BaseCombobox.Value>
    <BaseCombobox.Input aria-label="Fruits" className="flex-1" />
  </BaseCombobox.Chips>
  …
</BaseCombobox.Root>
```

**Filtering.** `useAutocompleteFilter(options?)` returns locale-aware matchers (`contains`, `startsWith`, `endsWith`) for `filter`, or for filtering items yourself and passing `filteredItems`.

**In a form.** Put it in `BaseFormField`'s `children`. The field gives it its `name`, label, validation, server errors and `data-invalid`. The form gets `itemToStringValue(item)` (or a `{ value, label }` item's `value`). A `multiple` combobox submits one entry per selected item, so read it with `formData.getAll(name)`. Only `required` is checked in the browser; other schema rules are checked by the server:

```tsx
<BaseFormField name="fruit" label="Fruit" schema={Schema.shape.fruit}>
  {constraints => (
    <BaseCombobox.Root items={fruits} itemToStringValue={fruit => String(fruit.id)} required={constraints.required}>
      …
    </BaseCombobox.Root>
  )}
</BaseFormField>
```
