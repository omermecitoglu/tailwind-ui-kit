"use client";
import { Select } from "@base-ui/react/select";
import { cn } from "cn";
import { clickableCursor } from "./cursorStyles";
import { type InputSize, inputBaseClasses, inputSizeClasses } from "./inputSizes";
import type { SelectTriggerState } from "./selectTypes";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

type BaseSelectTriggerProps = Omit<ComponentProps<"button">, "value"> & {
  /** The same sizes as `BaseInput`. */
  size?: InputSize,
  render?: RenderProp<"button", SelectTriggerState>,
  /** Set to `false` when `render` doesn't render a `<button>`. */
  nativeButton?: boolean,
};

/**
 * The button that shows the value and opens the popup. Renders a `<button>`, sized like `BaseInput`,
 * with `data-popup-open` while the popup is open and `data-placeholder` while nothing is selected.
 */
const BaseSelectTrigger = ({ size = "md", className, ...otherProps }: BaseSelectTriggerProps) => (
  <Select.Trigger
    {...otherProps}
    className={cn(
      "flex items-center justify-between gap-2 text-left select-none",
      clickableCursor,
      inputSizeClasses(size),
      inputBaseClasses,
      className,
    )}
  />
);

export default BaseSelectTrigger;
