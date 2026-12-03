"use client";
import { Field } from "@base-ui/react/field";
import { cn } from "cn";
import { type ComponentProps, use, useEffect, useMemo } from "react";
import { FieldContext } from "./FieldContext";
import { FormContext } from "./FormContext";
import { InsideFieldContext } from "./InsideFieldContext";
import getFieldConstraints from "./getFieldConstraints";
import type { FieldConstraintSource, FieldState } from "./fieldTypes";
import type { RenderProp } from "../../utils/render";

type BaseFieldRootProps = ComponentProps<"div"> & {
  /** Field name. It also links the server errors in `fieldErrors[name]`. */
  name: string,
  render?: RenderProp<"div", FieldState>,
  disabled?: boolean,
  /**
   * When the field validates itself. It is always validated on submit.
   * @default "onSubmit"
   */
  validationMode?: "onSubmit" | "onBlur" | "onChange",
  /** Wait this many milliseconds after the last change before validating, with `validationMode="onChange"`. */
  validationDebounceTime?: number,
} & FieldConstraintSource;

/** A form field: its label, control, description and errors. Renders a `<div>`, a flex column by default. */
const BaseFieldRoot = ({
  name,
  schema,
  constraints: givenConstraints,
  className,
  children,
  ...otherProps
}: BaseFieldRootProps) => {
  const { registerField, unregisterField } = use(FormContext);

  useEffect(() => {
    registerField(name);
    return () => {
      unregisterField(name);
    };
  }, [name]);

  const constraints = useMemo(
    () => (schema ? getFieldConstraints(schema) : givenConstraints),
    [schema, givenConstraints],
  );

  return (
    <Field.Root {...otherProps} name={name} className={cn("flex w-full flex-col items-start gap-1", className)}>
      <FieldContext value={{ name, constraints }}>
        <InsideFieldContext value>
          {children}
        </InsideFieldContext>
      </FieldContext>
    </Field.Root>
  );
};

export default BaseFieldRoot;
