# `BaseAlertDialog`

Import from `@omer-x/tailwind-ui-kit/dialog`. See the [README](../../README.md) for setup, theming and the other components.

A Base UI [`Alert Dialog`](https://base-ui.com/react/components/alert-dialog): a modal dialog the user has to respond to. It works like `BaseDialog`, with these differences:

- The popup has `role="alertdialog"`.
- It is always modal, and outside presses don't close it. Escape and `Close` buttons still do. There are no `modal` or `disablePointerDismissal` props.
- `Popup`, `Title`, `Description` and `Close` are `BaseDialog`'s parts, so they look the same and take the same props (`size`, `initialFocus`, `renderBackdrop`, …). See [`BaseDialog`'s default classes](BaseDialog.md) for what a `className` overrides.

```tsx
import { BaseAlertDialog } from "@omer-x/tailwind-ui-kit/dialog";

<BaseAlertDialog.Root>
  <BaseAlertDialog.Trigger render={<Button />}>Discard draft</BaseAlertDialog.Trigger>
  <BaseAlertDialog.Popup size="sm" className="rounded-lg bg-white p-6 shadow-lg">
    <BaseAlertDialog.Title>Discard draft?</BaseAlertDialog.Title>
    <BaseAlertDialog.Description>You can't undo this action.</BaseAlertDialog.Description>
    <BaseAlertDialog.Close render={<Button />}>Cancel</BaseAlertDialog.Close>
    <BaseAlertDialog.Close render={<Button />} onClick={discard}>Discard</BaseAlertDialog.Close>
  </BaseAlertDialog.Popup>
</BaseAlertDialog.Root>
```

| Part | Renders | Description |
|------|---------|-------------|
| `BaseAlertDialog.Root` | nothing | Groups the parts and holds the open state |
| `BaseAlertDialog.Trigger` | `<button>` | Opens the alert dialog. `data-popup-open` while its alert dialog is open |
| `BaseAlertDialog.Popup` | `<div>` | Same as `BaseDialog.Popup` |
| `BaseAlertDialog.Title` | `<h2>` | Same as `BaseDialog.Title` |
| `BaseAlertDialog.Description` | `<p>` | Same as `BaseDialog.Description` |
| `BaseAlertDialog.Close` | `<button>` | Same as `BaseDialog.Close` |

`BaseAlertDialog.Root` takes `BaseDialog.Root`'s props except `modal` and `disablePointerDismissal`: `open`, `defaultOpen`, `onOpenChange`, `onOpenChangeComplete`, `handle` (an `AlertDialogHandle<Payload>`), `triggerId`, `defaultTriggerId` and `children` (parts, or a function of `{ payload }`).

Put it inside a `BaseDialog.Popup` to confirm something from a dialog: it stacks on top like a nested dialog.
