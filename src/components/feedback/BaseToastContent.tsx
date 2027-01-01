"use client";
import { Toast } from "@base-ui/react/toast";
import { cn } from "cn";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

export type ToastContentState = {
  /** Whether the viewport's stack is expanded. */
  expanded: boolean,
  /** Whether the toast is behind the frontmost one in a collapsed stack. */
  behind: boolean,
};

type BaseToastContentProps = ComponentProps<"div"> & {
  render?: RenderProp<"div", ToastContentState>,
};

/**
 * The toast's content. Hidden while the toast is behind another one in a collapsed stack.
 * Renders a `<div>` with `data-behind` and `data-expanded`.
 */
const BaseToastContent = ({ className, ...otherProps }: BaseToastContentProps) => (
  <Toast.Content
    {...otherProps}
    className={cn(
      "overflow-hidden",
      "transition-opacity",
      "duration-250",
      "data-behind:pointer-events-none",
      "data-behind:opacity-0",
      "data-expanded:pointer-events-auto",
      "data-expanded:opacity-100",
      "motion-reduce:transition-none",
      className,
    )}
  />
);

export default BaseToastContent;
