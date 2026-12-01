"use client";
import { Autocomplete } from "@base-ui/react/autocomplete";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

type BaseAutocompleteGroupProps = ComponentProps<"div"> & {
  render?: RenderProp<"div">,
  /** The group's filtered items, for `BaseAutocomplete.Collection` inside it. */
  items?: readonly unknown[],
};

/** Groups related items under a `GroupLabel`. Renders a `<div>`. */
const BaseAutocompleteGroup = (props: BaseAutocompleteGroupProps) => (
  <Autocomplete.Group {...props} />
);

export default BaseAutocompleteGroup;
