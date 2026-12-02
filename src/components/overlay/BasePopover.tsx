"use client";
import { Popover } from "@base-ui/react/popover";
import BasePopoverArrow from "./BasePopoverArrow";
import BasePopoverClose from "./BasePopoverClose";
import BasePopoverDescription from "./BasePopoverDescription";
import BasePopoverPopup from "./BasePopoverPopup";
import BasePopoverTitle from "./BasePopoverTitle";
import BasePopoverTrigger from "./BasePopoverTrigger";
import BasePopoverViewport from "./BasePopoverViewport";
import { type PopoverHandle, toBaseUIHandle } from "./createPopoverHandle";
import type { ComponentProps, ReactNode, RefObject } from "react";

/** Imperative actions, through `actionsRef`. */
export type PopoverActions = {
  /** Closes the popover. */
  close: () => void,
};

type BasePopoverProps<Payload = unknown> = {
  open?: boolean,
  defaultOpen?: boolean,
  /** Called with the new state and the DOM event that changed it (none when it was changed from code). */
  onOpenChange?: (open: boolean, event: Event | undefined) => void,
  /** Called after the open or close transition ends. */
  onOpenChangeComplete?: (open: boolean) => void,
  /**
   * - `true`: page scroll is locked, the rest of the page ignores the pointer and focus is trapped
   *   (render a `Close` inside the popup, visually hidden if needed, so the trap is enabled).
   * - `"trap-focus"`: focus is trapped, but the page stays scrollable and clickable.
   * - `false`: the rest of the page stays usable.
   * @default false
   */
  modal?: boolean | "trap-focus",
  /** Imperative actions, e.g. `actionsRef.current?.close()`. */
  actionsRef?: RefObject<PopoverActions | null>,
  /** Connects triggers placed outside the popover, and opens it from code. Create one with `createPopoverHandle()`. */
  handle?: PopoverHandle<Payload>,
  /** The `id` of the trigger the popover belongs to, for a controlled popover with several triggers. */
  triggerId?: string | null,
  /** The `id` of the trigger an initially open popover belongs to. */
  defaultTriggerId?: string | null,
  /** The popover's parts, or a function that gets the payload of the trigger that opened it. */
  children?: ReactNode | ((context: { payload: Payload | undefined }) => ReactNode),
};

/** Groups the parts of a popover and holds its open state. Renders no element. */
const BasePopover = <Payload,>({ handle, onOpenChange, ...otherProps }: BasePopoverProps<Payload>) => (
  <Popover.Root
    {...otherProps as ComponentProps<typeof Popover.Root<Payload>>}
    handle={handle && toBaseUIHandle(handle) as Popover.Handle<Payload>}
    onOpenChange={onOpenChange && ((open, details) => onOpenChange(open, details.event))}
  />
);

export default Object.assign(BasePopover, {
  Trigger: BasePopoverTrigger,
  Popup: BasePopoverPopup,
  Arrow: BasePopoverArrow,
  Viewport: BasePopoverViewport,
  Title: BasePopoverTitle,
  Description: BasePopoverDescription,
  Close: BasePopoverClose,
});
