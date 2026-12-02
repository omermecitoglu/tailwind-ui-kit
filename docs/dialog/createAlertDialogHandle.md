# `createAlertDialogHandle`

Import from `@omer-x/tailwind-ui-kit/dialog`. See the [README](../../README.md) for setup, theming and the other components.

`createDialogHandle` for alert dialogs. It returns an `AlertDialogHandle<Payload>` with the same methods (`open`, `openWithPayload`, `close`, `isOpen`) and the same rules. Pass it to `BaseAlertDialog` and `BaseAlertDialog.Trigger`:

```tsx
import { BaseAlertDialog, createAlertDialogHandle } from "@omer-x/tailwind-ui-kit/dialog";

const removeAlert = createAlertDialogHandle<{ id: string, name: string }>();

<BaseAlertDialog.Trigger handle={removeAlert} payload={member} render={<Button />}>Remove</BaseAlertDialog.Trigger>

<BaseAlertDialog.Root handle={removeAlert}>
  {({ payload }) => payload && (
    <BaseAlertDialog.Popup size="sm">
      <BaseAlertDialog.Title>Remove {payload.name}?</BaseAlertDialog.Title>
    </BaseAlertDialog.Popup>
  )}
</BaseAlertDialog.Root>
```
