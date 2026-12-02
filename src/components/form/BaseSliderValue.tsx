"use client";
import { Slider } from "@base-ui/react/slider";
import type { SliderState } from "./BaseSliderRoot";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps, ReactNode } from "react";

type BaseSliderValueProps = Omit<ComponentProps<"output">, "children"> & {
  render?: RenderProp<"output", SliderState>,
  /** Shows something else than the formatted values, e.g. `(formatted) => formatted.join(" to ")`. */
  children?: (formattedValues: readonly string[], values: readonly number[]) => ReactNode,
};

/**
 * The value as text, formatted with the slider's `format` and `locale`. A range shows every thumb's value.
 * Renders an `<output>`.
 */
const BaseSliderValue = (props: BaseSliderValueProps) => (
  <Slider.Value {...props} />
);

export default BaseSliderValue;
