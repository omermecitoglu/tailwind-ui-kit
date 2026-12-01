"use client";
import { Autocomplete } from "@base-ui/react/autocomplete";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

type BaseAutocompleteStatusProps = ComponentProps<"div"> & {
  render?: RenderProp<"div">,
};

/**
 * A live region announced by screen readers, e.g. "Loading…" or "12 results".
 * Renders a `<div>`. Keep it mounted and change its children.
 */
const BaseAutocompleteStatus = (props: BaseAutocompleteStatusProps) => (
  <Autocomplete.Status {...props} />
);

export default BaseAutocompleteStatus;
