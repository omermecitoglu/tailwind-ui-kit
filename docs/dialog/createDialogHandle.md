# `createDialogHandle`

Import from `@omer-x/tailwind-ui-kit/dialog`. See the [README](../../README.md) for setup, theming and the other components.

Opens one dialog from triggers anywhere on the page, or from code. Each trigger can pass a `payload`, which the dialog's function children receive:

```tsx
import { BaseDialog, createDialogHandle } from "@omer-x/tailwind-ui-kit/dialog";

const deleteDialog = createDialogHandle<{ id: string, name: string }>();

// triggers anywhere on the page
<BaseDialog.Trigger handle={deleteDialog} payload={{ id: p.id, name: p.name }} render={<Button />}>Delete</BaseDialog.Trigger>

// one dialog on the page
<BaseDialog.Root handle={deleteDialog}>
  {({ payload }) => payload && (
    <BaseDialog.Popup size="sm">
      <BaseDialog.Title>Delete {payload.name}?</BaseDialog.Title>
    </BaseDialog.Popup>
  )}
</BaseDialog.Root>

// from code
deleteDialog.openWithPayload({ id, name });
```

A `DialogHandle<Payload>` has `open(triggerId?)`, `openWithPayload(payload)`, `close()` and `isOpen`.

- Calls are **ignored while the dialog isn't mounted**. Keep the `BaseDialog` with the handle rendered.
- Call them **from event handlers or effects, never during render**.
