"use client";
import { Slider } from "@base-ui/react/slider";
import { cn } from "cn";
import type { SliderState } from "./BaseSliderRoot";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

type BaseSliderIndicatorProps = ComponentProps<"div"> & {
  render?: RenderProp<"div", SliderState>,
};

/**
 * The filled part of the track: from the start to the thumb, or between the thumbs of a range.
 * Base UI sets its position and length inline. Renders a `<div>`.
 */
const BaseSliderIndicator = ({ className, ...otherProps }: BaseSliderIndicatorProps) => (
  <Slider.Indicator
    {...otherProps}
    className={cn("rounded-full", "select-none", className)}
  />
);

export default BaseSliderIndicator;
