"use client";
import { NumberField } from "@base-ui/react/number-field";
import { cn } from "cn";
import type { NumberFieldState } from "./BaseNumberFieldRoot";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

type BaseNumberFieldScrubAreaProps = ComponentProps<"span"> & {
  render?: RenderProp<"span", NumberFieldState>,
  /** The pointer movement that changes the value. @default "horizontal" */
  direction?: "horizontal" | "vertical",
  /** How many pixels the pointer moves per `step`. Higher is less sensitive. @default 2 */
  pixelSensitivity?: number,
  /** How far the pointer may move from the area's center before it wraps around. */
  teleportDistance?: number,
};

/**
 * An area the user drags (usually around the label) to change the value by `step`.
 * Renders a `<span>` with a resize cursor along its `direction`.
 */
const BaseNumberFieldScrubArea = ({ direction = "horizontal", className, ...otherProps }: BaseNumberFieldScrubAreaProps) => (
  <NumberField.ScrubArea
    {...otherProps}
    direction={direction}
    className={cn(
      "select-none",
      { "cursor-ew-resize": direction === "horizontal", "cursor-ns-resize": direction === "vertical" },
      className,
    )}
  />
);

export default BaseNumberFieldScrubArea;
