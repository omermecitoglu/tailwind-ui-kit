"use client";
import { Combobox } from "@base-ui/react/combobox";
import type { ComboboxTriggerState } from "./comboboxTypes";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

type BaseComboboxTriggerProps = ComponentProps<"button"> & {
  render?: RenderProp<"button", ComboboxTriggerState>,
  /** Set to `false` when `render` doesn't render a `<button>`. */
  nativeButton?: boolean,
};

/**
 * A button that opens the popup. Renders a `<button>`, with `data-popup-open` while the popup is open
 * and `data-placeholder` while nothing is selected. Can also show the `Value`, with the input in the popup.
 */
const BaseComboboxTrigger = (props: BaseComboboxTriggerProps) => (
  <Combobox.Trigger {...props} />
);

export default BaseComboboxTrigger;
