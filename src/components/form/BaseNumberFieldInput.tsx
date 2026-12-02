"use client";
import { NumberField } from "@base-ui/react/number-field";
import { cn } from "cn";
import { type InputSize, inputBaseClasses, inputSizeClasses } from "./inputSizes";
import type { NumberFieldState } from "./BaseNumberFieldRoot";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

type BaseNumberFieldInputProps = Omit<ComponentProps<"input">, "size" | "value" | "defaultValue" | "type"> & {
  /** The same sizes as `BaseInput`. */
  size?: InputSize,
  render?: RenderProp<"input", NumberFieldState>,
};

/**
 * The text input showing the formatted value. Renders an `<input>`, sized like `BaseInput`.
 * Arrow keys step by `step` (Shift: `largeStep`, Alt: `smallStep`), Home / End jump to `min` / `max`.
 */
const BaseNumberFieldInput = ({ size = "md", className, ...otherProps }: BaseNumberFieldInputProps) => (
  <NumberField.Input
    {...otherProps}
    className={cn(inputSizeClasses(size), inputBaseClasses, "min-w-0", "tabular-nums", className)}
  />
);

export default BaseNumberFieldInput;
