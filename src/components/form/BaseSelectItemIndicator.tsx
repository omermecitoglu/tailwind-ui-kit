"use client";
import { Select } from "@base-ui/react/select";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

export type SelectItemIndicatorState = {
  selected: boolean,
};

type BaseSelectItemIndicatorProps = ComponentProps<"span"> & {
  render?: RenderProp<"span", SelectItemIndicatorState>,
  /** Keeps the indicator in the DOM while the item isn't selected, e.g. to keep the items' text lined up. */
  keepMounted?: boolean,
};

/**
 * Marks the selected item (e.g. a check mark). Only rendered while the item is selected.
 * Renders a `<span>`. Bring your own icon as children, with `aria-hidden` so it stays out of the item's accessible name.
 */
const BaseSelectItemIndicator = (props: BaseSelectItemIndicatorProps) => (
  <Select.ItemIndicator {...props} />
);

export default BaseSelectItemIndicator;
