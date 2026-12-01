"use client";
import { OTPField } from "@base-ui/react/otp-field";
import { cn } from "cn";
import { type InputSize, inputBaseClasses } from "./inputSizes";
import type { OTPFieldInputState } from "./otpFieldTypes";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

type BaseOTPFieldInputProps = Omit<ComponentProps<"input">, "size" | "value" | "defaultValue"> & {
  /** `BaseInput`'s sizes: the slot is a square as tall as an input of that size. */
  size?: InputSize,
  render?: RenderProp<"input", OTPFieldInputState>,
};

/**
 * One character slot. Renders an `<input>`, a square as tall as `BaseInput` with centered text.
 * Typing moves to the next slot, Backspace to the previous one, and pasting fills the slots from here.
 * The first slot is named by the field's label; name the others with `aria-label`.
 */
const BaseOTPFieldInput = ({ size = "md", className, ...otherProps }: BaseOTPFieldInputProps) => (
  <OTPField.Input
    {...otherProps}
    className={cn({
      "size-12 text-base": size === "lg",
      "size-9 text-sm": size === "md",
      "size-8 text-sm": size === "sm",
      "size-7 text-xs": size === "xs",
    }, inputBaseClasses, "shrink-0", "p-0", "text-center", "tabular-nums", className)}
  />
);

export default BaseOTPFieldInput;
