"use client";
import { Slider } from "@base-ui/react/slider";
import { cn } from "cn";
import type { SliderState } from "./BaseSliderRoot";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

type BaseSliderControlProps = ComponentProps<"div"> & {
  render?: RenderProp<"div", SliderState>,
};

/**
 * The interactive area: pressing anywhere in it moves the closest thumb there.
 * Put a `BaseSlider.Track` inside it. Renders a `<div>`.
 */
const BaseSliderControl = ({ className, ...otherProps }: BaseSliderControlProps) => (
  <Slider.Control
    {...otherProps}
    className={cn(
      "flex",
      "touch-none",
      "items-center",
      "select-none",
      "data-disabled:cursor-not-allowed",
      "data-[orientation=horizontal]:w-full",
      "data-[orientation=horizontal]:py-2",
      "data-[orientation=vertical]:grow",
      "data-[orientation=vertical]:flex-col",
      "data-[orientation=vertical]:px-2",
      className,
    )}
  />
);

export default BaseSliderControl;
