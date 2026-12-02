"use client";
import { Popover } from "@base-ui/react/popover";
import { type PopoverHandle, toBaseUIHandle } from "./createPopoverHandle";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

export type PopoverTriggerState = {
  disabled: boolean,
  /** Whether the popover is open and was opened by this trigger. */
  open: boolean,
};

type BasePopoverTriggerProps<Payload = unknown> = ComponentProps<"button"> & {
  render?: RenderProp<"button", PopoverTriggerState>,
  /** Set to `false` when `render` doesn't render a `<button>`. */
  nativeButton?: boolean,
  /** Connects a trigger placed outside its `BasePopover`. Create one with `createPopoverHandle()`. */
  handle?: PopoverHandle<Payload>,
  /** Passed to the popover's function children when this trigger opens it. */
  payload?: Payload,
  /** Also opens the popover when the trigger is hovered. @default false */
  openOnHover?: boolean,
  /** The wait before opening on hover, in milliseconds. Needs `openOnHover`. @default 300 */
  delay?: number,
  /** The wait before closing a popover opened on hover, in milliseconds. Needs `openOnHover`. @default 0 */
  closeDelay?: number,
};

/**
 * The button that opens the popover on click.
 * Renders a `<button>`, with `data-popup-open` while its popover is open.
 */
const BasePopoverTrigger = <Payload,>({ handle, ...otherProps }: BasePopoverTriggerProps<Payload>) => (
  <Popover.Trigger {...otherProps} handle={handle && toBaseUIHandle(handle) as Popover.Handle<Payload>} />
);

export default BasePopoverTrigger;
