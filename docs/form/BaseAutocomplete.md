# `BaseAutocomplete`

Import from `@omer-x/tailwind-ui-kit/form`. See the [README](../../README.md) for setup, theming and the other components.

A Base UI [`Autocomplete`](https://base-ui.com/react/components/autocomplete): a text input that suggests matching items as you type. The input is free text; choosing an item fills it in. A simple one needs no more than this:

```tsx
import { BaseAutocomplete } from "@omer-x/tailwind-ui-kit/form";

<BaseAutocomplete.Root items={fruits}>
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
</BaseAutocomplete.Root>
```

The parts are reached with dot notation, which works in server components too. Function props (render functions, handlers such as `onValueChange`) can only be passed from a client component, e.g. your app's themed wrapper.

| Part | Renders | Description |
|------|---------|-------------|
| `BaseAutocomplete.Root` | nothing | Groups the parts, holds the input's value and filters `items` |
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

`BaseAutocomplete.Root` props. Their type is exported as `BaseAutocompleteProps<Item>`, for your themed wrapper's props:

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
| `renderPositioner` | Style or replace the element that positions the popup (`z-50`). A `className` on the element wins over the kit's conflicting classes, e.g. `<div className="z-40" />` |
| `container`, `keepMounted` | Portal target (default `<body>`), and keeping the popup in the DOM while closed |
| `backdrop`, `renderBackdrop` | Renders a `fixed inset-0` backdrop (off by default, use it with `modal`) |
| `arrow`, `renderArrow`, `arrowPadding` | An arrow pointing at the input. Rendered when `arrow` (its content, e.g. an `<svg>`) or `renderArrow` is given |
| `finalFocus` | The element focused when the popup closes |

**Your own filtering.** `useAutocompleteFilter(options?)` returns locale-aware matchers (`contains`, `startsWith`, `endsWith`, accent- and case-insensitive by default). Pass one as `filter`, or filter items yourself and pass `filteredItems`:

```tsx
const filter = useAutocompleteFilter();
<BaseAutocomplete.Root items={fruits} filter={filter.startsWith}>…</BaseAutocomplete.Root>
```

**In a form.** Put it in `BaseFormField`'s `children`. The field gives it its `name`, label, validation, server errors and `data-invalid`, and `onlyDirty` sees its value. Only `required` is checked in the browser; other schema rules are checked by the server:

```tsx
<BaseFormField name="fruit" label="Fruit" schema={Schema.shape.fruit}>
  {constraints => (
    <BaseAutocomplete.Root items={fruits} required={constraints.required}>
      …
    </BaseAutocomplete.Root>
  )}
</BaseFormField>
```
