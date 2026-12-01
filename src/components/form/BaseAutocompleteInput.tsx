"use client";
import { Autocomplete } from "@base-ui/react/autocomplete";
import { cn } from "cn";
import { type InputSize, inputBaseClasses, inputSizeClasses } from "./inputSizes";
import type { AutocompleteInputState } from "./autocompleteTypes";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

type BaseAutocompleteInputProps = Omit<ComponentProps<"input">, "size" | "value" | "defaultValue"> & {
  /** The same sizes as `BaseInput`. */
  size?: InputSize,
  render?: RenderProp<"input", AutocompleteInputState>,
};

/** The text input the user types in. Renders an `<input>`, sized like `BaseInput`. */
const BaseAutocompleteInput = ({ size = "md", className, ...otherProps }: BaseAutocompleteInputProps) => (
  <Autocomplete.Input
    {...otherProps}
    className={cn(inputSizeClasses(size), inputBaseClasses, className)}
  />
);

export default BaseAutocompleteInput;
