import { AlertDialog } from "@base-ui/react/alert-dialog";
import { type DialogHandle, toKitHandle } from "./createDialogHandle";

/**
 * Opens and closes an alert dialog from anywhere: from triggers outside the alert dialog and from code.
 * Create one with `createAlertDialogHandle()` and pass it to `BaseAlertDialog` and its triggers.
 *
 * Calls are ignored while no `BaseAlertDialog` with this handle is mounted.
 * Call the methods from event handlers or effects, never during render.
 */
export type AlertDialogHandle<Payload = unknown> = DialogHandle<Payload>;

/**
 * Creates a handle to open an alert dialog from triggers outside it, or from code.
 * Pass the payload type to type the payload of triggers and `openWithPayload`.
 */
export default function createAlertDialogHandle<Payload = unknown>(): AlertDialogHandle<Payload> {
  return toKitHandle(AlertDialog.createHandle<Payload>());
}
