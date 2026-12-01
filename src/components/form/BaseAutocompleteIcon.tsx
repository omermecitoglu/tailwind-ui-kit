"use client";
import { Autocomplete } from "@base-ui/react/autocomplete";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

type BaseAutocompleteIconProps = ComponentProps<"span"> & {
  render?: RenderProp<"span">,
};

/** A decorative icon, hidden from assistive technology. Renders a `<span>`. Bring your own icon as children. */
const BaseAutocompleteIcon = (props: BaseAutocompleteIconProps) => (
  <Autocomplete.Icon {...props} />
);

export default BaseAutocompleteIcon;
