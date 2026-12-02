"use client";
import { Meter } from "@base-ui/react/meter";
import type { MeterState } from "./BaseMeterRoot";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps, ReactNode } from "react";

type BaseMeterValueProps = Omit<ComponentProps<"span">, "children"> & {
  render?: RenderProp<"span", MeterState>,
  /** Shows something else than the formatted value, e.g. `(formatted, value) => `${value} GB``. */
  children?: (formattedValue: string, value: number) => ReactNode,
};

/**
 * The value as text, formatted with the meter's `format` and `locale` (a percentage by default).
 * Hidden from assistive technology, which reads the meter's own value. Renders a `<span>`.
 */
const BaseMeterValue = (props: BaseMeterValueProps) => (
  <Meter.Value {...props} />
);

export default BaseMeterValue;
