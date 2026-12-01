"use client";
import { Select } from "@base-ui/react/select";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

export type SelectSeparatorState = {
  orientation: "horizontal" | "vertical",
};

type BaseSelectSeparatorProps = ComponentProps<"div"> & {
  render?: RenderProp<"div", SelectSeparatorState>,
  /** @default "horizontal" */
  orientation?: "horizontal" | "vertical",
};

/** A line between items or groups. Renders a `<div>` with `role="separator"` and `data-orientation`. */
const BaseSelectSeparator = (props: BaseSelectSeparatorProps) => (
  <Select.Separator {...props} />
);

export default BaseSelectSeparator;
