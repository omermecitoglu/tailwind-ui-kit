"use client";
import { Combobox } from "@base-ui/react/combobox";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

export type ComboboxItemIndicatorState = {
  selected: boolean,
};

type BaseComboboxItemIndicatorProps = ComponentProps<"span"> & {
  render?: RenderProp<"span", ComboboxItemIndicatorState>,
  /** Keeps the indicator in the DOM while the item isn't selected, e.g. to keep the items' text lined up. */
  keepMounted?: boolean,
};

/**
 * Marks a selected item (e.g. a check mark). Only rendered while the item is selected.
 * Renders a `<span>`. Bring your own icon as children, with `aria-hidden` so it stays out of the item's accessible name.
 */
const BaseComboboxItemIndicator = (props: BaseComboboxItemIndicatorProps) => (
  <Combobox.ItemIndicator {...props} />
);

export default BaseComboboxItemIndicator;
