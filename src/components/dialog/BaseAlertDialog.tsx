"use client";
import { AlertDialog } from "@base-ui/react/alert-dialog";
import BaseAlertDialogTrigger from "./BaseAlertDialogTrigger";
import BaseDialogClose from "./BaseDialogClose";
import BaseDialogDescription from "./BaseDialogDescription";
import BaseDialogPopup from "./BaseDialogPopup";
import BaseDialogTitle from "./BaseDialogTitle";
import { toBaseUIHandle } from "./createDialogHandle";
import type { AlertDialogHandle } from "./createAlertDialogHandle";
import type { ReactNode } from "react";

type BaseAlertDialogProps<Payload = unknown> = {
  open?: boolean,
  defaultOpen?: boolean,
  /** Called with the new state and the DOM event that changed it (none when it was changed from code). */
  onOpenChange?: (open: boolean, event: Event | undefined) => void,
  /** Called after the open or close transition ends. */
  onOpenChangeComplete?: (open: boolean) => void,
  /** Connects triggers placed outside the alert dialog, and opens it from code. Create one with `createAlertDialogHandle()`. */
  handle?: AlertDialogHandle<Payload>,
  /** The `id` of the trigger the alert dialog belongs to, for a controlled alert dialog with several triggers. */
  triggerId?: string | null,
  /** The `id` of the trigger an initially open alert dialog belongs to. */
  defaultTriggerId?: string | null,
  /** The alert dialog's parts, or a function that gets the payload of the trigger that opened it. */
  children?: ReactNode | ((context: { payload: Payload | undefined }) => ReactNode),
};

/**
 * Groups the parts of an alert dialog: a modal dialog that requires a response.
 * Outside presses don't close it. Renders no element.
 */
const BaseAlertDialog = <Payload,>({ handle, onOpenChange, ...otherProps }: BaseAlertDialogProps<Payload>) => (
  <AlertDialog.Root
    {...otherProps}
    handle={handle && toBaseUIHandle(handle) as AlertDialog.Handle<Payload>}
    onOpenChange={onOpenChange && ((open, details) => onOpenChange(open, details.event))}
  />
);

// Base UI's alert dialog shares these parts with its dialog, so the kit shares them too
export default Object.assign(BaseAlertDialog, {
  Trigger: BaseAlertDialogTrigger,
  Popup: BaseDialogPopup,
  Title: BaseDialogTitle,
  Description: BaseDialogDescription,
  Close: BaseDialogClose,
});
