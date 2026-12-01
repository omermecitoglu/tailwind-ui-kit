"use client";
import { AlertDialog } from "@base-ui/react/alert-dialog";
import { toBaseUIHandle } from "./createDialogHandle";
import type { DialogTriggerState } from "./BaseDialogTrigger";
import type { AlertDialogHandle } from "./createAlertDialogHandle";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

export type BaseAlertDialogTriggerProps<Payload = unknown> = ComponentProps<"button"> & {
  render?: RenderProp<"button", DialogTriggerState>,
  /** Connects a trigger placed outside its `BaseAlertDialog`. Create one with `createAlertDialogHandle()`. */
  handle?: AlertDialogHandle<Payload>,
  /** Passed to the alert dialog's function children when this trigger opens it. */
  payload?: Payload,
  /** Set to `false` when `render` doesn't render a `<button>`. */
  nativeButton?: boolean,
};

/** A button that opens the alert dialog. Renders a `<button>`, with `data-popup-open` while its alert dialog is open. */
const BaseAlertDialogTrigger = <Payload,>({ handle, ...otherProps }: BaseAlertDialogTriggerProps<Payload>) => (
  <AlertDialog.Trigger {...otherProps} handle={handle && toBaseUIHandle(handle) as AlertDialog.Handle<Payload>} />
);

export default BaseAlertDialogTrigger;
