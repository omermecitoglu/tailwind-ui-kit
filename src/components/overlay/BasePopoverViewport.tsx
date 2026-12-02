"use client";
import { Popover } from "@base-ui/react/popover";
import type { PopoverInstant } from "./BasePopoverPopup";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

export type PopoverViewportState = {
  /** The direction the new trigger is in, relative to the previous one (e.g. `"right"`). */
  activationDirection: string | undefined,
  /** Whether the content is changing from one trigger's to another's. */
  transitioning: boolean,
  instant: PopoverInstant,
};

type BasePopoverViewportProps = ComponentProps<"div"> & {
  render?: RenderProp<"div", PopoverViewportState>,
};

/**
 * Animates the popup's content when one popover is opened by several triggers and its content depends
 * on the trigger. Wrap the content in it, inside the popup. Renders a `<div>`, with
 * `data-activation-direction` and `data-transitioning`.
 */
const BasePopoverViewport = (props: BasePopoverViewportProps) => <Popover.Viewport {...props} />;

export default BasePopoverViewport;
