"use client";
import { Combobox } from "@base-ui/react/combobox";
import type { ReactNode } from "react";

type BaseComboboxValueProps<Value> = {
  /**
   * Shown as is, or a function of the selected value (an array with `multiple`), e.g. to render chips.
   * Without children, renders the selected item's label.
   */
  children?: ReactNode | ((value: Value) => ReactNode),
  /** Shown while nothing is selected. */
  placeholder?: ReactNode,
};

/** The selected value, anywhere inside `BaseCombobox`. Renders no element. */
const BaseComboboxValue = <Value,>(props: BaseComboboxValueProps<Value>) => (
  <Combobox.Value {...props as BaseComboboxValueProps<unknown>} />
);

export default BaseComboboxValue;
