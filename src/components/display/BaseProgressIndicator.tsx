"use client";
import { Progress } from "@base-ui/react/progress";
import { cn } from "cn";
import { barIndicatorClassName } from "./barStyles";
import type { ProgressState } from "./BaseProgressRoot";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

type BaseProgressIndicatorProps = ComponentProps<"div"> & {
  render?: RenderProp<"div", ProgressState>,
};

/**
 * The filled part of the track. Its width follows the value.
 * While indeterminate it has no width of its own, so it fills the track and pulses. Renders a `<div>`.
 */
const BaseProgressIndicator = ({ className, ...otherProps }: BaseProgressIndicatorProps) => (
  <Progress.Indicator
    {...otherProps}
    className={cn(
      barIndicatorClassName,
      "data-indeterminate:w-full",
      "data-indeterminate:animate-pulse",
      "motion-reduce:data-indeterminate:animate-none",
      className,
    )}
  />
);

export default BaseProgressIndicator;
