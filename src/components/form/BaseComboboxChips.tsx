"use client";
import { Combobox } from "@base-ui/react/combobox";
import { cn } from "cn";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

type BaseComboboxChipsProps = ComponentProps<"div"> & {
  render?: RenderProp<"div">,
};

/**
 * Holds the chips of a `multiple` combobox, usually with the input after them. Arrow keys move between
 * the chips and the input. Renders a `<div>` (`flex flex-wrap items-center`).
 */
const BaseComboboxChips = ({ className, ...otherProps }: BaseComboboxChipsProps) => (
  <Combobox.Chips {...otherProps} className={cn("flex flex-wrap items-center", className)} />
);

export default BaseComboboxChips;
