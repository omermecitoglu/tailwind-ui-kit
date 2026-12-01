"use client";
import { Combobox } from "@base-ui/react/combobox";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

export type ComboboxClearState = {
  open: boolean,
  disabled: boolean,
  /** Whether there's a value or text to clear. */
  visible: boolean,
};

type BaseComboboxClearProps = ComponentProps<"button"> & {
  render?: RenderProp<"button", ComboboxClearState>,
  /** Keeps the button in the DOM while there's nothing to clear. */
  keepMounted?: boolean,
  /** Set to `false` when `render` doesn't render a `<button>`. */
  nativeButton?: boolean,
};

/** A button that clears the selected value and the input. Renders a `<button>`, only while there's something to clear. */
const BaseComboboxClear = (props: BaseComboboxClearProps) => (
  <Combobox.Clear {...props} />
);

export default BaseComboboxClear;
