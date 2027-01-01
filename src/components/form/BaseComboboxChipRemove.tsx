"use client";
import { Combobox } from "@base-ui/react/combobox";
import { cn } from "cn";
import { clickableCursor } from "./cursorStyles";
import type { ComboboxChipState } from "./BaseComboboxChip";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

type BaseComboboxChipRemoveProps = ComponentProps<"button"> & {
  render?: RenderProp<"button", ComboboxChipState>,
  /** Set to `false` when `render` doesn't render a `<button>`. */
  nativeButton?: boolean,
};

/** A button that removes its chip. Renders a `<button>`. Bring your own icon, and an `aria-label`. */
const BaseComboboxChipRemove = ({ className, ...otherProps }: BaseComboboxChipRemoveProps) => (
  <Combobox.ChipRemove {...otherProps} className={cn(clickableCursor, className)} />
);

export default BaseComboboxChipRemove;
