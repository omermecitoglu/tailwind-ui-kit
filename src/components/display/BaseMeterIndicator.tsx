"use client";
import { Meter } from "@base-ui/react/meter";
import { cn } from "cn";
import { barIndicatorClassName } from "./barStyles";
import type { MeterState } from "./BaseMeterRoot";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

type BaseMeterIndicatorProps = ComponentProps<"div"> & {
  render?: RenderProp<"div", MeterState>,
};

/** The filled part of the track. Its width follows the value. Renders a `<div>`. */
const BaseMeterIndicator = ({ className, ...otherProps }: BaseMeterIndicatorProps) => (
  <Meter.Indicator
    {...otherProps}
    className={cn(barIndicatorClassName, className)}
  />
);

export default BaseMeterIndicator;
