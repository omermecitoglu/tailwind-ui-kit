"use client";
import { Toast } from "@base-ui/react/toast";
import type { ToastAlign, ToastSide } from "./toastTypes";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

export type ToastArrowState = {
  side: ToastSide,
  align: ToastAlign,
  /** Whether the arrow can't point at the center of the anchor. */
  uncentered: boolean,
};

type BaseToastArrowProps = ComponentProps<"div"> & {
  render?: RenderProp<"div", ToastArrowState>,
};

/**
 * An arrow that points at an anchored toast's anchor. Put it inside `BaseToast`.
 * Renders a `<div>` with `data-side` and `data-align`. Size and draw it with `className` or `children`.
 */
const BaseToastArrow = (props: BaseToastArrowProps) => <Toast.Arrow {...props} />;

export default BaseToastArrow;
