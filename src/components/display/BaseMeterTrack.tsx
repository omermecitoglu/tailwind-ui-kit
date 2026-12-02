"use client";
import { Meter } from "@base-ui/react/meter";
import { cn } from "cn";
import { type BarSize, barTrackClassName } from "./barStyles";
import type { MeterState } from "./BaseMeterRoot";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

type BaseMeterTrackProps = ComponentProps<"div"> & {
  render?: RenderProp<"div", MeterState>,
  /** The track's height. */
  size?: BarSize,
};

/** The whole range of the meter. Put a `BaseMeter.Indicator` inside it. Renders a `<div>`. */
const BaseMeterTrack = ({ size = "md", className, ...otherProps }: BaseMeterTrackProps) => (
  <Meter.Track
    {...otherProps}
    className={cn(barTrackClassName(size), className)}
  />
);

export default BaseMeterTrack;
