"use client";
import { Toolbar } from "@base-ui/react/toolbar";
import { cn } from "cn";
import { type InputSize, inputBaseClasses, inputSizeClasses } from "../form/inputSizes";
import type { ToolbarItemState } from "./BaseToolbarRoot";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

type BaseToolbarInputProps = Omit<ComponentProps<"input">, "size"> & {
  render?: RenderProp<"input", ToolbarItemState>,
  /** The same sizes as `BaseInput`. */
  size?: InputSize,
  /**
   * Keeps a disabled input focusable, so keyboard users can find it.
   * @default true
   */
  focusableWhenDisabled?: boolean,
};

/**
 * A text input that the toolbar's arrow keys move to and out of (from its start or end).
 * Sized like `BaseInput`. Renders an `<input>`.
 */
const BaseToolbarInput = ({ size = "md", className, ...otherProps }: BaseToolbarInputProps) => (
  <Toolbar.Input
    {...otherProps}
    className={cn(inputSizeClasses(size), inputBaseClasses, className)}
  />
);

export default BaseToolbarInput;
