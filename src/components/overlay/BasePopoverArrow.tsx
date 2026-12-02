"use client";
import { Popover } from "@base-ui/react/popover";
import type { PopoverAlign, PopoverSide } from "./BasePopoverPopup";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

export type PopoverArrowState = {
  open: boolean,
  side: PopoverSide,
  align: PopoverAlign,
  /** Whether the arrow can't point at the center of the anchor. */
  uncentered: boolean,
};

type BasePopoverArrowProps = ComponentProps<"div"> & {
  render?: RenderProp<"div", PopoverArrowState>,
};

/**
 * An arrow that points at the trigger. Put it inside `Popup`.
 * Renders a `<div>` with `data-side`, `data-align` and `data-uncentered`. Size and draw it with `className` or `children`.
 */
const BasePopoverArrow = (props: BasePopoverArrowProps) => <Popover.Arrow {...props} />;

export default BasePopoverArrow;
