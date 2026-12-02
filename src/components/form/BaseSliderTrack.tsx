"use client";
import { Slider } from "@base-ui/react/slider";
import { cn } from "cn";
import { type SliderSize, sliderTrackClassName } from "./sliderStyles";
import type { SliderState } from "./BaseSliderRoot";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

type BaseSliderTrackProps = ComponentProps<"div"> & {
  render?: RenderProp<"div", SliderState>,
  /** The track's thickness. */
  size?: SliderSize,
};

/** The whole range of the slider. Put a `BaseSlider.Indicator` and the thumbs inside it. Renders a `<div>`. */
const BaseSliderTrack = ({ size = "md", className, ...otherProps }: BaseSliderTrackProps) => (
  <Slider.Track
    {...otherProps}
    className={cn(sliderTrackClassName(size), className)}
  />
);

export default BaseSliderTrack;
