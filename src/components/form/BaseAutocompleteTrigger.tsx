"use client";
import { Autocomplete } from "@base-ui/react/autocomplete";
import type { AutocompleteInputState } from "./autocompleteTypes";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

type BaseAutocompleteTriggerProps = ComponentProps<"button"> & {
  render?: RenderProp<"button", AutocompleteInputState>,
  /** Set to `false` when `render` doesn't render a `<button>`. */
  nativeButton?: boolean,
};

/** A button that opens the popup. Renders a `<button>`, with `data-popup-open` while the popup is open. */
const BaseAutocompleteTrigger = (props: BaseAutocompleteTriggerProps) => (
  <Autocomplete.Trigger {...props} />
);

export default BaseAutocompleteTrigger;
