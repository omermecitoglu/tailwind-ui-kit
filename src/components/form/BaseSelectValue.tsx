"use client";
import { Select } from "@base-ui/react/select";
import { cn } from "cn";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps, ReactNode } from "react";

export type SelectValueState = {
  /** The selected value (an array with `multiple`), `null` when nothing is selected. */
  value: unknown,
  /** Whether nothing is selected, so the placeholder shows. */
  placeholder: boolean,
};

type BaseSelectValueProps<Value> = Omit<ComponentProps<"span">, "children"> & {
  render?: RenderProp<"span", SelectValueState>,
  /** Shown while nothing is selected. */
  placeholder?: ReactNode,
  /**
   * Shown as is, or a function of the selected value.
   * Without children, renders the selected item's label (from `items`, or the item's text).
   */
  children?: ReactNode | ((value: Value) => ReactNode),
};

/** The selected value's label, inside the trigger. Renders a `<span>`, with `data-placeholder` while nothing is selected. */
const BaseSelectValue = <Value,>({ className, ...otherProps }: BaseSelectValueProps<Value>) => (
  <Select.Value
    {...otherProps as ComponentProps<typeof Select.Value>}
    className={cn("min-w-0 flex-1 truncate", className)}
  />
);

export default BaseSelectValue;
