"use client";
import { Select } from "@base-ui/react/select";
import type { FieldState } from "./BaseFormField";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

type BaseSelectLabelProps = Omit<ComponentProps<"div">, "id"> & {
  render?: RenderProp<"div", FieldState>,
};

/**
 * Names the select for assistive technology. Clicking it focuses the trigger. Renders a `<div>`.
 * Not needed inside `BaseFormField`, whose `label` already names it.
 */
const BaseSelectLabel = (props: BaseSelectLabelProps) => (
  <Select.Label {...props} />
);

export default BaseSelectLabel;
