"use client";
import { NumberField } from "@base-ui/react/number-field";
import type { NumberFieldState } from "./BaseNumberFieldRoot";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

type BaseNumberFieldScrubAreaCursorProps = ComponentProps<"span"> & {
  render?: RenderProp<"span", NumberFieldState>,
};

/**
 * Shown instead of the system cursor while scrubbing.
 * Put it inside `BaseNumberField.ScrubArea` and bring your own icon as children.
 * Renders a `<span>` in a portal, only while scrubbing with a mouse. It uses the Pointer Lock API and is never shown in Safari.
 */
const BaseNumberFieldScrubAreaCursor = (props: BaseNumberFieldScrubAreaCursorProps) => (
  <NumberField.ScrubAreaCursor {...props} />
);

export default BaseNumberFieldScrubAreaCursor;
