"use client";
import { Combobox } from "@base-ui/react/combobox";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

export type ComboboxSeparatorState = {
  orientation: "horizontal" | "vertical",
};

type BaseComboboxSeparatorProps = ComponentProps<"div"> & {
  render?: RenderProp<"div", ComboboxSeparatorState>,
  /** @default "horizontal" */
  orientation?: "horizontal" | "vertical",
};

/** A line between items or groups. Renders a `<div>` with `role="separator"` and `data-orientation`. */
const BaseComboboxSeparator = (props: BaseComboboxSeparatorProps) => (
  <Combobox.Separator {...props} />
);

export default BaseComboboxSeparator;
