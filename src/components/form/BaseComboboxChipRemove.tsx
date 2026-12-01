"use client";
import { Combobox } from "@base-ui/react/combobox";
import type { ComboboxChipState } from "./BaseComboboxChip";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

type BaseComboboxChipRemoveProps = ComponentProps<"button"> & {
  render?: RenderProp<"button", ComboboxChipState>,
  /** Set to `false` when `render` doesn't render a `<button>`. */
  nativeButton?: boolean,
};

/** A button that removes its chip. Renders a `<button>`. Bring your own icon, and an `aria-label`. */
const BaseComboboxChipRemove = (props: BaseComboboxChipRemoveProps) => (
  <Combobox.ChipRemove {...props} />
);

export default BaseComboboxChipRemove;
