"use client";
import { Tooltip } from "@base-ui/react/tooltip";
import type { TooltipInstant } from "./BaseTooltipPopup";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

export type TooltipViewportState = {
  /** The direction the new trigger is in, relative to the previous one (e.g. `"right"`). */
  activationDirection: string | undefined,
  /** Whether the content is changing from one trigger's to another's. */
  transitioning: boolean,
  instant: TooltipInstant,
};

type BaseTooltipViewportProps = ComponentProps<"div"> & {
  render?: RenderProp<"div", TooltipViewportState>,
};

/**
 * Animates the popup's content when one tooltip is opened by several triggers and its content depends
 * on the trigger. Wrap the content in it, inside the popup. Renders a `<div>`, with
 * `data-activation-direction` and `data-transitioning`.
 */
const BaseTooltipViewport = (props: BaseTooltipViewportProps) => <Tooltip.Viewport {...props} />;

export default BaseTooltipViewport;
