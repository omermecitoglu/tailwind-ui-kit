"use client";
import { NumberField } from "@base-ui/react/number-field";
import { cn } from "cn";
import type { NumberFieldState } from "./BaseNumberFieldRoot";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

type BaseNumberFieldGroupProps = ComponentProps<"div"> & {
  render?: RenderProp<"div", NumberFieldState>,
};

/** Holds the input with the increment and decrement buttons in a row (`flex items-stretch`). Renders a `<div>`. */
const BaseNumberFieldGroup = ({ className, ...otherProps }: BaseNumberFieldGroupProps) => (
  <NumberField.Group
    {...otherProps}
    className={cn("flex", "items-stretch", className)}
  />
);

export default BaseNumberFieldGroup;
