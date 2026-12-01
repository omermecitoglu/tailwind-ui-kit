"use client";
import { Autocomplete } from "@base-ui/react/autocomplete";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

type BaseAutocompleteRowProps = ComponentProps<"div"> & {
  render?: RenderProp<"div">,
};

/** A row of items in a grid list (`BaseAutocomplete` with `grid`). Renders a `<div>`. */
const BaseAutocompleteRow = (props: BaseAutocompleteRowProps) => (
  <Autocomplete.Row {...props} />
);

export default BaseAutocompleteRow;
