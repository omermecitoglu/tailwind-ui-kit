"use client";
import { Slider } from "@base-ui/react/slider";
import { cn } from "cn";
import { type SliderSize, sliderThumbClassName } from "./sliderStyles";
import type { SliderState } from "./BaseSliderRoot";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps, FocusEventHandler, KeyboardEventHandler, Ref } from "react";

type BaseSliderThumbProps = Omit<ComponentProps<"div">, "onFocus" | "onBlur" | "onKeyDown"> & {
  render?: RenderProp<"div", SliderState>,
  /** The thumb's size. */
  size?: SliderSize,
  /** The index of the thumb's value in a range. Needed for server rendering of a range. */
  index?: number,
  disabled?: boolean,
  /** The thumb's accessible name, built from its index. Use it when no label names the slider. */
  getAriaLabel?: (index: number) => string,
  /** Text that screen readers announce for the thumb's value. */
  getAriaValueText?: (formattedValue: string, value: number, index: number) => string,
  /** A ref to the thumb's hidden `<input type="range">`. */
  inputRef?: Ref<HTMLInputElement>,
  /** Called when the thumb's `<input>` gets focus. */
  onFocus?: FocusEventHandler<HTMLInputElement>,
  /** Called when the thumb's `<input>` loses focus. */
  onBlur?: FocusEventHandler<HTMLInputElement>,
  /** Called on key presses in the thumb's `<input>`. */
  onKeyDown?: KeyboardEventHandler<HTMLInputElement>,
};

/**
 * The draggable handle of a value. Renders a `<div>` with a hidden `<input type="range">` inside,
 * which takes the focus and submits the value with the form.
 */
const BaseSliderThumb = ({ size = "md", className, ...otherProps }: BaseSliderThumbProps) => (
  <Slider.Thumb
    {...otherProps}
    className={cn(sliderThumbClassName(size), className)}
  />
);

export default BaseSliderThumb;
