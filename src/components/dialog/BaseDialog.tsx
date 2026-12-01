"use client";
import { Dialog } from "@base-ui/react/dialog";
import BaseDialogClose from "./BaseDialogClose";
import BaseDialogDescription from "./BaseDialogDescription";
import BaseDialogPopup from "./BaseDialogPopup";
import BaseDialogTitle from "./BaseDialogTitle";
import BaseDialogTrigger from "./BaseDialogTrigger";
import { type DialogHandle, toBaseUIHandle } from "./createDialogHandle";
import type { ReactNode } from "react";

type BaseDialogProps<Payload = unknown> = {
  open?: boolean,
  defaultOpen?: boolean,
  /** Called with the new state and the DOM event that changed it (none when it was changed from code). */
  onOpenChange?: (open: boolean, event: Event | undefined) => void,
  /** Called after the open or close transition ends. */
  onOpenChangeComplete?: (open: boolean) => void,
  /**
   * - `true`: focus is trapped, page scroll is locked and the rest of the page ignores the pointer.
   * - `false`: the rest of the page stays usable.
   * - `"trap-focus"`: focus is trapped, but the page scrolls and takes pointer input.
   * @default true
   */
  modal?: boolean | "trap-focus",
  /** Keeps the dialog open on outside presses. */
  disablePointerDismissal?: boolean,
  /** Connects triggers placed outside the dialog, and opens it from code. Create one with `createDialogHandle()`. */
  handle?: DialogHandle<Payload>,
  /** The `id` of the trigger the dialog belongs to, for a controlled dialog with several triggers. */
  triggerId?: string | null,
  /** The `id` of the trigger an initially open dialog belongs to. */
  defaultTriggerId?: string | null,
  /** The dialog's parts, or a function that gets the payload of the trigger that opened it. */
  children?: ReactNode | ((context: { payload: Payload | undefined }) => ReactNode),
};

/** Groups the parts of a dialog. Renders no element. */
const BaseDialog = <Payload,>({ handle, onOpenChange, ...otherProps }: BaseDialogProps<Payload>) => (
  <Dialog.Root
    {...otherProps}
    handle={handle && toBaseUIHandle(handle) as Dialog.Handle<Payload>}
    onOpenChange={onOpenChange && ((open, details) => onOpenChange(open, details.event))}
  />
);

export default Object.assign(BaseDialog, {
  Trigger: BaseDialogTrigger,
  Popup: BaseDialogPopup,
  Title: BaseDialogTitle,
  Description: BaseDialogDescription,
  Close: BaseDialogClose,
});
