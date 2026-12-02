"use client";
import { Field } from "@base-ui/react/field";
import type { FieldState } from "./fieldTypes";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

type BaseFieldLabelProps = ComponentProps<"label"> & {
  render?: RenderProp<"label", FieldState>,
  /**
   * Whether `render` renders a native `<label>`. Set to `false` when it renders another element
   * (e.g. a `<div>` for a control a `<label>` can't point at, like `BaseSlider` or `BaseRadioGroup`).
   * @default true
   */
  nativeLabel?: boolean,
};

/** Names the field's control. Renders a `<label>`. */
const BaseFieldLabel = (props: BaseFieldLabelProps) => <Field.Label {...props} />;

export default BaseFieldLabel;
