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
   * As a function, it gets the field's constraints; pass on the ones the control supports.
   * A function can't be passed from a server component: pass the element there, with the constraints you have.
   * The control takes the field's `name` by itself.
   */
  children?: ReactNode | ((constraints: FieldConstraints) => ReactNode),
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
    {typeof children === "function"
      ? <ConstrainedChildren>{children}</ConstrainedChildren>
      : children ?? <BaseField.Control render={control} />}
    <BaseField.Errors render={renderErrors} />
  </BaseField.Root>
);

export default BaseFormField;
