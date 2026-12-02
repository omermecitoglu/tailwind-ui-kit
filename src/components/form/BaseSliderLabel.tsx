"use client";
import { Slider } from "@base-ui/react/slider";
import type { SliderState } from "./BaseSliderRoot";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

type BaseSliderLabelProps = Omit<ComponentProps<"div">, "id"> & {
  render?: RenderProp<"div", SliderState>,
};

/** The slider's visible name. It labels every thumb for assistive technology. Renders a `<div>`. */
const BaseSliderLabel = (props: BaseSliderLabelProps) => (
  <Slider.Label {...props} />
);

export default BaseSliderLabel;
