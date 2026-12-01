"use client";
import { Field } from "@base-ui/react/field";
import { getFieldConstraints } from "@omer-x/zod-to-form-constraints";
import { cn } from "cn";
import ClientSideError from "./ClientSideError";
import FieldRoot from "./FieldRoot";
import ServerSideError from "./ServerSideError";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps, ReactNode } from "react";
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

/** The native constraints read from the field's schema. */
export type FieldConstraints = Pick<ComponentProps<"input">, "type" | "required" | "minLength" | "maxLength" | "min" | "max">;

type BaseFormFieldProps = {
  schema: ZodType,
  name: string,
  label?: string,
  control?: RenderProp<"input", FieldState>,
  /**
   * Renders a control that isn't a single `<input>` (e.g. `BaseAutocomplete`) instead of `control`.
   * Gets the constraints read from `schema`; pass on the ones the control supports.
   * The control takes the field's `name` by itself.
   */
  children?: (constraints: FieldConstraints) => ReactNode,
  renderLabel?: RenderProp<"label", FieldState>,
  /**
   * Whether `renderLabel` renders a native `<label>`. Set to `false` when it renders another element
   * (e.g. a `<div>` for a control a `<label>` can't point at, like `BaseSlider` or `BaseRadioGroup`).
   * @default true
   */
  nativeLabel?: boolean,
  renderErrors?: RenderProp<"div", FieldState>,
  className?: string,
};

const BaseFormField = ({
  schema,
  name,
  label,
  control,
  children,
  renderLabel,
  nativeLabel = true,
  renderErrors,
  className,
}: BaseFormFieldProps) => (
  <FieldRoot name={name} className={cn("flex w-full flex-col items-start gap-1", className)}>
    {typeof label !== "undefined" && (
      <Field.Label render={renderLabel} nativeLabel={nativeLabel}>
        {label}
      </Field.Label>
    )}
    {children
      ? children(getFieldConstraints(schema))
      // Field.Control registers the control with Base UI's Form, which validates it on submit (#65)
      : <Field.Control name={name} render={control} {...getFieldConstraints(schema)} />}
    <ClientSideError schema={schema} render={renderErrors} />
    <ServerSideError name={name} render={renderErrors} />
  </FieldRoot>
);

export default BaseFormField;
