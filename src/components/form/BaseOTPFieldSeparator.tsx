"use client";
import { OTPField } from "@base-ui/react/otp-field";
import { cn } from "cn";
import type { RenderProp } from "../../utils/render";
import type { SeparatorState } from "../layout/BaseSeparator";
import type { ComponentProps } from "react";

type BaseOTPFieldSeparatorProps = ComponentProps<"div"> & {
  render?: RenderProp<"div", SeparatorState>,
  /** @default "horizontal" */
  orientation?: "horizontal" | "vertical",
};

/**
 * Divides the slots into groups. Renders a `<div>` with `role="separator"`, centered in the row.
 * It has no size or color: give it content (e.g. `–`) or a size and a background with `className`.
 */
const BaseOTPFieldSeparator = ({ className, ...otherProps }: BaseOTPFieldSeparatorProps) => (
  <OTPField.Separator
    {...otherProps}
    className={cn("shrink-0", "self-center", "select-none", className)}
  />
);

export default BaseOTPFieldSeparator;
