"use client";
import { NumberField } from "@base-ui/react/number-field";
import { cn } from "cn";
import { numberFieldButtonClassName } from "./numberFieldStyles";
import type { NumberFieldState } from "./BaseNumberFieldRoot";
import type { InputSize } from "./inputSizes";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

type BaseNumberFieldDecrementProps = ComponentProps<"button"> & {
  /** A square as tall as an input of the same size. */
  size?: InputSize,
  render?: RenderProp<"button", NumberFieldState>,
  /** Set to `false` when `render` doesn't render a `<button>`. @default true */
  nativeButton?: boolean,
};

/**
 * A button that decreases the value by `step` (Shift: `largeStep`, Alt: `smallStep`), repeatedly while held.
 * Renders a `<button>` named "Decrease" unless given an `aria-label`. Bring your own icon as children.
 */
const BaseNumberFieldDecrement = ({ size = "md", className, ...otherProps }: BaseNumberFieldDecrementProps) => (
  <NumberField.Decrement
    {...otherProps}
    className={cn(numberFieldButtonClassName(size), className)}
  />
);

export default BaseNumberFieldDecrement;
