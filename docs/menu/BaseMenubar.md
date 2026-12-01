# `BaseMenubar`

Import from `@omer-x/tailwind-ui-kit/menu`. See the [README](../../README.md) for setup, theming and the other components.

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
