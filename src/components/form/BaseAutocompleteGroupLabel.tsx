"use client";
import { Autocomplete } from "@base-ui/react/autocomplete";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

type BaseAutocompleteGroupLabelProps = ComponentProps<"div"> & {
  render?: RenderProp<"div">,
};

/** The heading that names a group. Renders a `<div>`. */
const BaseAutocompleteGroupLabel = (props: BaseAutocompleteGroupLabelProps) => (
  <Autocomplete.GroupLabel {...props} />
);

export default BaseAutocompleteGroupLabel;
