"use client";
import { Combobox } from "@base-ui/react/combobox";
import type { FieldState } from "./BaseFormField";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

type BaseComboboxLabelProps = Omit<ComponentProps<"div">, "id"> & {
  render?: RenderProp<"div", FieldState>,
};

/**
 * Names the combobox for assistive technology. Clicking it focuses the input. Renders a `<div>`.
 * Not needed inside `BaseFormField`, whose `label` already names it.
 */
const BaseComboboxLabel = (props: BaseComboboxLabelProps) => (
  <Combobox.Label {...props} />
);

export default BaseComboboxLabel;
