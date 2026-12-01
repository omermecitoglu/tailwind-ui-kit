"use client";
import { Tooltip } from "@base-ui/react/tooltip";
import { type TooltipHandle, toBaseUIHandle } from "./createTooltipHandle";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

export type TooltipTriggerState = {
  /** Whether the tooltip is open and was opened by this trigger. */
  open: boolean,
};

type BaseTooltipTriggerProps<Payload = unknown> = Omit<ComponentProps<"button">, "disabled"> & {
  render?: RenderProp<"button", TooltipTriggerState>,
  /** Connects a trigger placed outside its `BaseTooltip`. Create one with `createTooltipHandle()`. */
  handle?: TooltipHandle<Payload>,
  /** Passed to the tooltip's function children when this trigger opens it. */
  payload?: Payload,
  /** The wait before opening on hover, in milliseconds. Overrides `TooltipProvider`'s. @default 600 */
  delay?: number,
  /** The wait before closing, in milliseconds. Overrides `TooltipProvider`'s. @default 0 */
  closeDelay?: number,
  /** Closes the tooltip when the trigger is clicked. @default true */
  closeOnClick?: boolean,
  /**
   * Stops this trigger from opening the tooltip. The element itself stays enabled (it gets `data-trigger-disabled`).
   * To disable the button as well, pass `disabled` to the `render` element.
   */
  disabled?: boolean,
};

/**
 * The element the tooltip belongs to. Hovering or focusing it opens the tooltip.
 * Renders a `<button>`, with `data-popup-open` while its tooltip is open.
 */
const BaseTooltipTrigger = <Payload,>({ handle, ...otherProps }: BaseTooltipTriggerProps<Payload>) => (
  <Tooltip.Trigger {...otherProps} handle={handle && toBaseUIHandle(handle) as Tooltip.Handle<Payload>} />
);

export default BaseTooltipTrigger;
