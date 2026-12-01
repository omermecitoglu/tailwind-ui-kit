"use client";
import { Autocomplete } from "@base-ui/react/autocomplete";
import { cn } from "cn";
import type { AutocompleteInputState } from "./autocompleteTypes";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

type BaseAutocompleteInputGroupProps = ComponentProps<"div"> & {
  render?: RenderProp<"div", AutocompleteInputState>,
};

/** Groups the input with its trigger and clear button. The popup is placed against it. Renders a `<div>`. */
const BaseAutocompleteInputGroup = ({ className, ...otherProps }: BaseAutocompleteInputGroupProps) => (
  <Autocomplete.InputGroup {...otherProps} className={cn("relative flex items-center", className)} />
);

export default BaseAutocompleteInputGroup;
