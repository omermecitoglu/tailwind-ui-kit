"use client";
import { Dialog } from "@base-ui/react/dialog";
import { type DialogHandle, toBaseUIHandle } from "./createDialogHandle";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

export type DialogTriggerState = {
  disabled: boolean,
  /** Whether the dialog is open and was opened by this trigger. */
  open: boolean,
};

export type BaseDialogTriggerProps<Payload = unknown> = ComponentProps<"button"> & {
  render?: RenderProp<"button", DialogTriggerState>,
  /** Connects a trigger placed outside its `BaseDialog`. Create one with `createDialogHandle()`. */
  handle?: DialogHandle<Payload>,
  /** Passed to the dialog's function children when this trigger opens it. */
  payload?: Payload,
  /** Set to `false` when `render` doesn't render a `<button>`. */
  nativeButton?: boolean,
};

/** A button that opens the dialog. Renders a `<button>`, with `data-popup-open` while its dialog is open. */
const BaseDialogTrigger = <Payload,>({ handle, ...otherProps }: BaseDialogTriggerProps<Payload>) => (
  <Dialog.Trigger {...otherProps} handle={handle && toBaseUIHandle(handle) as Dialog.Handle<Payload>} />
);

export default BaseDialogTrigger;
