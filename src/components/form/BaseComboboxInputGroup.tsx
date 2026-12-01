"use client";
import { Combobox } from "@base-ui/react/combobox";
import { cn } from "cn";
import type { ComboboxInputState } from "./comboboxTypes";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

type BaseComboboxInputGroupProps = ComponentProps<"div"> & {
  render?: RenderProp<"div", ComboboxInputState>,
};

/** Groups the input with its trigger and clear button. The popup is placed against it. Renders a `<div>`. */
const BaseComboboxInputGroup = ({ className, ...otherProps }: BaseComboboxInputGroupProps) => (
  <Combobox.InputGroup {...otherProps} className={cn("relative flex items-center", className)} />
);

export default BaseComboboxInputGroup;
