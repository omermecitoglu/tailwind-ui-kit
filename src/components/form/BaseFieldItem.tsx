"use client";
import { Field } from "@base-ui/react/field";
import type { FieldState } from "./fieldTypes";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

type BaseFieldItemProps = ComponentProps<"div"> & {
  render?: RenderProp<"div", FieldState>,
  /** Disables the control inside. The field's own `disabled` wins. */
  disabled?: boolean,
};

/**
 * Wraps one item of a group control (e.g. a `BaseCheckbox` in a `BaseCheckboxGroup`), so a `BaseField.Description`
 * inside it describes that item only. Renders a `<div>`.
 */
const BaseFieldItem = (props: BaseFieldItemProps) => <Field.Item {...props} />;

export default BaseFieldItem;
