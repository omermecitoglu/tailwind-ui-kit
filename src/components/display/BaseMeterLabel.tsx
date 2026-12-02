"use client";
import { Meter } from "@base-ui/react/meter";
import type { MeterState } from "./BaseMeterRoot";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

type BaseMeterLabelProps = ComponentProps<"span"> & {
  render?: RenderProp<"span", MeterState>,
};

/** The meter's visible name. It labels the meter for assistive technology. Renders a `<span>`. */
const BaseMeterLabel = (props: BaseMeterLabelProps) => (
  <Meter.Label {...props} />
);

export default BaseMeterLabel;
