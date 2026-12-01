"use client";
import { Autocomplete } from "@base-ui/react/autocomplete";
import type { ReactNode } from "react";

type BaseAutocompleteValueProps = {
  /** Shown as is, or a function of the input's value. Without children, renders the value. */
  children?: ReactNode | ((value: string) => ReactNode),
};

/** The input's current value, anywhere inside `BaseAutocomplete`. Renders no element. */
const BaseAutocompleteValue = (props: BaseAutocompleteValueProps) => (
  <Autocomplete.Value {...props} />
);

export default BaseAutocompleteValue;
