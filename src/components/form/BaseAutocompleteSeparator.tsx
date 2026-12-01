"use client";
import { Autocomplete } from "@base-ui/react/autocomplete";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

export type AutocompleteSeparatorState = {
  orientation: "horizontal" | "vertical",
};

type BaseAutocompleteSeparatorProps = ComponentProps<"div"> & {
  render?: RenderProp<"div", AutocompleteSeparatorState>,
  /** @default "horizontal" */
  orientation?: "horizontal" | "vertical",
};

/** A line between items or groups. Renders a `<div>` with `role="separator"` and `data-orientation`. */
const BaseAutocompleteSeparator = (props: BaseAutocompleteSeparatorProps) => (
  <Autocomplete.Separator {...props} />
);

export default BaseAutocompleteSeparator;
