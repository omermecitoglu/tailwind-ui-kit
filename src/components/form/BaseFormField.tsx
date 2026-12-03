"use client";
import * as BaseField from "./BaseField";
import useFieldConstraints from "./useFieldConstraints";
import type { FieldConstraintSource, FieldConstraints, FieldState } from "./fieldTypes";
import type { RenderProp } from "../../utils/render";
import type { ReactNode } from "react";

export type { FieldConstraints, FieldState } from "./fieldTypes";

type BaseFormFieldProps = FieldConstraintSource & {
  name: string,
  label?: string,
  control?: RenderProp<"input", FieldState>,
  /**
   * Renders a control that isn't a single `<input>` (e.g. `BaseAutocomplete`) instead of `control`.
   * Gets the field's constraints; pass on the ones the control supports.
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

type ConstrainedChildrenProps = {
  children: (constraints: FieldConstraints) => ReactNode,
};

const ConstrainedChildren = ({ children }: ConstrainedChildrenProps) => children(useFieldConstraints());

/** The common field in one component: a label, a control and its errors, built from `BaseField`'s parts. */
const BaseFormField = ({
  schema,
  constraints,
  name,
  label,
  control,
  children,
  renderLabel,
  nativeLabel = true,
  renderErrors,
  className,
}: BaseFormFieldProps) => (
  <BaseField.Root {...(schema ? { schema } : { constraints })} name={name} className={className}>
    {typeof label !== "undefined" && (
      <BaseField.Label render={renderLabel} nativeLabel={nativeLabel}>
        {label}
      </BaseField.Label>
    )}
    {children
      ? <ConstrainedChildren>{children}</ConstrainedChildren>
      : <BaseField.Control render={control} />}
    <BaseField.Errors render={renderErrors} />
  </BaseField.Root>
);

export default BaseFormField;
