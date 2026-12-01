"use client";
import { Tooltip } from "@base-ui/react/tooltip";
import type { TooltipAlign, TooltipInstant, TooltipSide } from "./BaseTooltipPopup";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

export type TooltipArrowState = {
  open: boolean,
  side: TooltipSide,
  align: TooltipAlign,
  /** Whether the arrow can't point at the center of the anchor. */
  uncentered: boolean,
  instant: TooltipInstant,
};

type BaseTooltipArrowProps = ComponentProps<"div"> & {
  render?: RenderProp<"div", TooltipArrowState>,
};

/**
 * An arrow that points at the trigger. Put it inside `Popup`.
 * Renders a `<div>` with `data-side`, `data-align` and `data-uncentered`. Size and draw it with `className` or `children`.
 */
const BaseTooltipArrow = (props: BaseTooltipArrowProps) => <Tooltip.Arrow {...props} />;

export default BaseTooltipArrow;
