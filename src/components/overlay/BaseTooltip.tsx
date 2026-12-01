"use client";
import { Tooltip } from "@base-ui/react/tooltip";
import TooltipProvider from "../providers/TooltipProvider";
import BaseTooltipArrow from "./BaseTooltipArrow";
import BaseTooltipPopup from "./BaseTooltipPopup";
import BaseTooltipTrigger from "./BaseTooltipTrigger";
import BaseTooltipViewport from "./BaseTooltipViewport";
import { type TooltipHandle, toBaseUIHandle } from "./createTooltipHandle";
import type { ComponentProps, ReactNode, RefObject } from "react";

/** Imperative actions, through `actionsRef`. */
export type TooltipActions = {
  /** Closes the tooltip. */
  close: () => void,
};

type BaseTooltipProps<Payload = unknown> = {
  open?: boolean,
  defaultOpen?: boolean,
  /** Called with the new state and the DOM event that changed it (none when it was changed from code). */
  onOpenChange?: (open: boolean, event: Event | undefined) => void,
  /** Called after the open or close transition ends. */
  onOpenChangeComplete?: (open: boolean) => void,
  /** Closes the tooltip when the pointer leaves the trigger, even onto the popup. @default false */
  disableHoverablePopup?: boolean,
  /** Makes the popup follow the pointer along this axis. @default "none" */
  trackCursorAxis?: "none" | "x" | "y" | "both",
  /** Stops every trigger from opening the tooltip. */
  disabled?: boolean,
  /** Imperative actions, e.g. `actionsRef.current?.close()`. */
  actionsRef?: RefObject<TooltipActions | null>,
  /** Connects triggers placed outside the tooltip, and opens it from code. Create one with `createTooltipHandle()`. */
  handle?: TooltipHandle<Payload>,
  /** The `id` of the trigger the tooltip belongs to, for a controlled tooltip with several triggers. */
  triggerId?: string | null,
  /** The `id` of the trigger an initially open tooltip belongs to. */
  defaultTriggerId?: string | null,
  /** The tooltip's parts, or a function that gets the payload of the trigger that opened it. */
  children?: ReactNode | ((context: { payload: Payload | undefined }) => ReactNode),
};

/** Groups the parts of a tooltip and holds its open state. Renders no element. */
const BaseTooltip = <Payload,>({ handle, onOpenChange, ...otherProps }: BaseTooltipProps<Payload>) => (
  <Tooltip.Root
    {...otherProps as ComponentProps<typeof Tooltip.Root<Payload>>}
    handle={handle && toBaseUIHandle(handle) as Tooltip.Handle<Payload>}
    onOpenChange={onOpenChange && ((open, details) => onOpenChange(open, details.event))}
  />
);

export default Object.assign(BaseTooltip, {
  Provider: TooltipProvider,
  Trigger: BaseTooltipTrigger,
  Popup: BaseTooltipPopup,
  Arrow: BaseTooltipArrow,
  Viewport: BaseTooltipViewport,
});
