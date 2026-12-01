"use client";
import { Field } from "@base-ui/react/field";
import { getFieldConstraints } from "@omer-x/zod-to-form-constraints";
import { cn } from "cn";
import ClientSideError from "./ClientSideError";
import FieldRoot from "./FieldRoot";
import ServerSideError from "./ServerSideError";
import type { RenderProp } from "../../utils/render";
import type { ZodType } from "zod";

export type FieldState = {
  disabled: boolean,
  /** The control has lost focus at least once. */
  touched: boolean,
  /** The value differs from the initial one. */
  dirty: boolean,
  /** `null` until the field is validated. */
  valid: boolean | null,
  filled: boolean,
  focused: boolean,
};

type BaseFormFieldProps = {
  schema: ZodType,
  name: string,
  label?: string,
  control?: RenderProp<"input", FieldState>,
  renderLabel?: RenderProp<"label", FieldState>,
  renderErrors?: RenderProp<"div", FieldState>,
  className?: string,
};

const BaseFormField = ({
  schema,
  name,
  label,
  control,
  renderLabel,
  renderErrors,
  className,
}: BaseFormFieldProps) => (
  <FieldRoot name={name} className={cn("flex w-full flex-col items-start gap-1", className)}>
    {typeof label !== "undefined" && (
      <Field.Label render={renderLabel}>
        {label}
      </Field.Label>
    )}
    {/* Field.Control registers the control with Base UI's Form, which validates it on submit (#65) */}
    <Field.Control name={name} render={control} {...getFieldConstraints(schema)} />
    <ClientSideError schema={schema} render={renderErrors} />
    <ServerSideError name={name} render={renderErrors} />
  </FieldRoot>
);

export default BaseFormField;
