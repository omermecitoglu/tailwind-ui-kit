# `createMenuHandle`

Import from `@omer-x/tailwind-ui-kit/menu`. See the [README](../../README.md) for setup, theming and the other components.

Opens one menu from triggers anywhere on the page, or from code. Each trigger can pass a `payload`, which the menu's function children receive:

```tsx
import { BaseMenu, createMenuHandle } from "@omer-x/tailwind-ui-kit/menu";

const rowMenu = createMenuHandle<{ id: string, name: string }>();

// triggers anywhere on the page
<BaseMenu.Trigger id={`row-${row.id}`} handle={rowMenu} payload={row} render={<Button />}>Options</BaseMenu.Trigger>

// one menu on the page
<BaseMenu.Root handle={rowMenu}>
  {({ payload }) => payload && (
    <BaseMenu.Popup>
      <BaseMenu.Item onClick={() => rename(payload.id)}>Rename {payload.name}</BaseMenu.Item>
    </BaseMenu.Popup>
  )}
</BaseMenu.Root>

// from code
rowMenu.open(`row-${id}`);
```

A `MenuHandle<Payload>` has `open(triggerId)`, `close()` and `isOpen`. Unlike the dialog handles, it has no `openWithPayload`: a menu is placed against its trigger, so `open` needs the `id` of a trigger with the same handle (it throws when there's none).

- Calls are **ignored while the menu isn't mounted**. Keep the `BaseMenu` with the handle rendered.
- Call them **from event handlers or effects, never during render**.
