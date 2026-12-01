"use client";
import { Combobox } from "@base-ui/react/combobox";
import { cn } from "cn";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

export type ComboboxChipState = {
  disabled: boolean,
};

type BaseComboboxChipProps = ComponentProps<"div"> & {
  render?: RenderProp<"div", ComboboxChipState>,
};

/** A selected item of a `multiple` combobox. Backspace or Delete removes it. Renders a `<div>` (`inline-flex items-center`). */
const BaseComboboxChip = ({ className, ...otherProps }: BaseComboboxChipProps) => (
  <Combobox.Chip {...otherProps} className={cn("inline-flex items-center", className)} />
);

export default BaseComboboxChip;
