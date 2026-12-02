"use client";
import { PreviewCard } from "@base-ui/react/preview-card";
import type { PreviewCardAlign, PreviewCardSide } from "./BasePreviewCardPopup";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

export type PreviewCardArrowState = {
  open: boolean,
  side: PreviewCardSide,
  align: PreviewCardAlign,
  /** Whether the arrow can't point at the center of the anchor. */
  uncentered: boolean,
};

type BasePreviewCardArrowProps = ComponentProps<"div"> & {
  render?: RenderProp<"div", PreviewCardArrowState>,
};

/**
 * An arrow that points at the trigger. Put it inside `Popup`.
 * Renders a `<div>` with `data-side`, `data-align` and `data-uncentered`. Size and draw it with `className` or `children`.
 */
const BasePreviewCardArrow = (props: BasePreviewCardArrowProps) => <PreviewCard.Arrow {...props} />;

export default BasePreviewCardArrow;
