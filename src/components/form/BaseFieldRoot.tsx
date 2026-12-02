"use client";
import { Field } from "@base-ui/react/field";
import { cn } from "cn";
import { type ComponentProps, use, useEffect } from "react";
import { FieldContext } from "./FieldContext";
import { FormContext } from "./FormContext";
import { InsideFieldContext } from "./InsideFieldContext";
import type { FieldState } from "./fieldTypes";
import type { RenderProp } from "../../utils/render";
import type { ZodType } from "zod";

type BaseFieldRootProps = ComponentProps<"div"> & {
  /** Field name. It also links the server errors in `fieldErrors[name]`. */
  name: string,
  /** Source of the HTML constraints that `BaseField.Control` and `useFieldConstraints` read. */
  schema: ZodType,
  render?: RenderProp<"div", FieldState>,
  disabled?: boolean,
  /**
   * When the field validates itself. It is always validated on submit.
   * @default "onSubmit"
   */
  validationMode?: "onSubmit" | "onBlur" | "onChange",
  /** Wait this many milliseconds after the last change before validating, with `validationMode="onChange"`. */
  validationDebounceTime?: number,
};

/** A form field: its label, control, description and errors. Renders a `<div>`, a flex column by default. */
const BaseFieldRoot = ({
  name,
  schema,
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

  return (
    <Field.Root {...otherProps} name={name} className={cn("flex w-full flex-col items-start gap-1", className)}>
      <FieldContext value={{ name, schema }}>
        <InsideFieldContext value>
          {children}
        </InsideFieldContext>
      </FieldContext>
    </Field.Root>
  );
};

export default BaseFieldRoot;
