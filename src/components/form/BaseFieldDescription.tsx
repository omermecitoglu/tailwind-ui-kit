"use client";
import { Field } from "@base-ui/react/field";
import type { FieldState } from "./fieldTypes";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

type BaseFieldDescriptionProps = ComponentProps<"p"> & {
  render?: RenderProp<"p", FieldState>,
};

/** Help text for the field. The control is described by it (`aria-describedby`). Renders a `<p>`. */
const BaseFieldDescription = (props: BaseFieldDescriptionProps) => <Field.Description {...props} />;

export default BaseFieldDescription;
