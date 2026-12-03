"use client";
import { Combobox } from "@base-ui/react/combobox";
import type { FieldState } from "./fieldTypes";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

type BaseComboboxLabelProps = Omit<ComponentProps<"div">, "id"> & {
  render?: RenderProp<"div", FieldState>,
};

/**
 * Names the combobox's `Trigger` for assistive technology. Renders a `<div>`.
 * It can't name the `Input`: when the input is the control, use `BaseField.Label` or a native `<label>`.
 */
const BaseComboboxLabel = (props: BaseComboboxLabelProps) => (
  <Combobox.Label {...props} />
);

export default BaseComboboxLabel;
