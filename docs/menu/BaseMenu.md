# `BaseMenu`

Import from `@omer-x/tailwind-ui-kit/menu`. See the [README](../../README.md) for setup, theming and the other components.

A Base UI [`Menu`](https://base-ui.com/react/components/menu): a list of actions opened from a button, with keyboard navigation, submenus, checkbox and radio items, and optional filtering. It uses the same `Popup`, `Arrow`, items, groups and submenus as `BaseContextMenu` (see above), so one set of styles themes both. A simple menu needs no more than this:

```tsx
import { BaseMenu } from "@omer-x/tailwind-ui-kit/menu";

<BaseMenu.Root>
  <BaseMenu.Trigger render={<Button />}>Actions</BaseMenu.Trigger>
  <BaseMenu.Popup sideOffset={4} className="rounded-md border bg-white shadow-lg">
    <BaseMenu.Item className="data-highlighted:bg-neutral-100" onClick={edit}>Edit</BaseMenu.Item>
    <BaseMenu.Separator className="bg-neutral-200" />
    <BaseMenu.Item className="data-highlighted:bg-neutral-100" onClick={remove}>Delete</BaseMenu.Item>
  </BaseMenu.Popup>
</BaseMenu.Root>
```

Parts besides the shared ones (`Popup`, `Arrow`, `Item`, `LinkItem`, `Separator`, `Group`, `GroupLabel`, `RadioGroup`, `RadioItem`, `CheckboxItem`, `Submenu`, `SubmenuTrigger`):

| Part | Renders | Description |
|------|---------|-------------|
| `BaseMenu.Root` | nothing | Groups the parts and holds the open state |
| `BaseMenu.Trigger` | `<button>` | Opens the menu. `data-popup-open` while its menu is open. Takes `handle`, `payload`, `openOnHover` (also open on hover), `delay` / `closeDelay` (hover delays in ms, default `100` / `0`) and `nativeButton` |
| `BaseMenu.Input` | `<input>` | The search box of a `filterable` menu (`role="searchbox"`) |
| `BaseMenu.Clear` | `<button>` | Clears the search box. Only rendered while there's a query. A pointer shortcut: out of the tab order and `aria-hidden` |
| `BaseMenu.Empty` | `<div>` | Shown only when no item matches (`role="status"`). Not rendered otherwise |
| `BaseMenu.List` | `<div>` | Holds the items when the popup has other content too (the search box). Scrolls when the popup runs out of space (`min-h-0 flex-1 overflow-y-auto`) |
| `BaseMenu.Viewport` | `<div>` | Animates the content when one menu is opened by several triggers and its content depends on the trigger. `data-activation-direction`, `data-transitioning` |

The popup is placed below the trigger and centered by default (`side="bottom"`, `align="center"`).

`BaseMenu.Root` props:

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `open` / `defaultOpen` | `boolean` | `false` | Controlled / initial open state |
| `onOpenChange` | `(open, event, trigger) => void` | | Called with the new state, the DOM event that changed it (`undefined` when changed from code) and the trigger element it was opened from (`undefined` when no trigger opened it). Use `trigger.id` to set a controlled `triggerId` |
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

**Filtering.** `filterable` (on `BaseMenu.Root` or a `Submenu`) lets the user filter the items by typing in an `Input`. Put the items in a `List`; items that don't match are removed. The popup becomes a `role="dialog"` holding the search box and the `role="menu"` list. Make the popup a flex column (`flex flex-col`) so only the list scrolls:

```tsx
<BaseMenu.Root filterable>
  <BaseMenu.Trigger render={<Button />}>Labels</BaseMenu.Trigger>
  <BaseMenu.Popup className="flex flex-col">
    <BaseMenu.Input aria-label="Search labels" placeholder="Search labels" />
    <BaseMenu.Empty className="py-1.5">No labels found</BaseMenu.Empty>
    <BaseMenu.List>
      {labels.map(label => <BaseMenu.CheckboxItem key={label}>{label}</BaseMenu.CheckboxItem>)}
    </BaseMenu.List>
  </BaseMenu.Popup>
</BaseMenu.Root>
```

| Prop | Type | Description |
|------|------|-------------|
| `filter` | `(text, query) => boolean \| null` | Decides what matches, from the item's `label` (or text) and the trimmed query. Defaults to "contains", ignoring case, accents and punctuation. `null` shows every item (filter them yourself) |
| `autoHighlight` | `boolean \| "always"` | Highlights the first match while there's a query (`"always"`: also without one) |
| `locale` | `Intl.LocalesArgument` | Locale of the default filter |
| `query` / `defaultQuery` | `string` | The query, controlled / uncontrolled. It's cleared when the menu closes |
| `onQueryChange` | `(query, event) => void` | Called with the new query and the DOM event |
