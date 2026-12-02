"use client";
import { Field } from "@base-ui/react/field";
import { type ComponentProps, use } from "react";
import { FieldContext } from "./FieldContext";
import useFieldConstraints from "./useFieldConstraints";
import type { FieldState } from "./fieldTypes";
import type { RenderProp } from "../../utils/render";

type BaseFieldControlProps = Omit<ComponentProps<"input">, "name"> & {
  /** The input to render, e.g. your themed `BaseInput`. Defaults to a plain `<input>`. */
  render?: RenderProp<"input", FieldState>,
};

/**
 * The field's `<input>`. Takes the field's name and the constraints read from its schema (props you pass win),
 * gets the field state as data attributes (`data-invalid`, `data-dirty`, …) and is validated by the form.
 */
const BaseFieldControl = (props: BaseFieldControlProps) => {
  const field = use(FieldContext);
  const constraints = useFieldConstraints();
  // Field.Control registers the control with Base UI's Form, which validates it on submit (#65)
  return <Field.Control {...constraints} {...props} name={field?.name} />;
};

export default BaseFieldControl;
