"use client";
import { Autocomplete } from "@base-ui/react/autocomplete";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

type BaseAutocompleteEmptyProps = ComponentProps<"div"> & {
  render?: RenderProp<"div">,
};

/**
 * Its children are shown only when no item matches. Renders a `<div>` that is always there (it's a
 * live region), so give it spacing with `not-empty:` or remove it with `empty:` variants.
 */
const BaseAutocompleteEmpty = (props: BaseAutocompleteEmptyProps) => (
  <Autocomplete.Empty {...props} />
);

export default BaseAutocompleteEmpty;
