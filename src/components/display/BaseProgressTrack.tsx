"use client";
import { Progress } from "@base-ui/react/progress";
import { cn } from "cn";
import { type BarSize, barTrackClassName } from "./barStyles";
import type { ProgressState } from "./BaseProgressRoot";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

type BaseProgressTrackProps = ComponentProps<"div"> & {
  render?: RenderProp<"div", ProgressState>,
  /** The track's height. */
  size?: BarSize,
};

/** The whole range of the progress bar. Put a `BaseProgress.Indicator` inside it. Renders a `<div>`. */
const BaseProgressTrack = ({ size = "md", className, ...otherProps }: BaseProgressTrackProps) => (
  <Progress.Track
    {...otherProps}
    className={cn(barTrackClassName(size), className)}
  />
);

export default BaseProgressTrack;
