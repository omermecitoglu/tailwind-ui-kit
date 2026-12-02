"use client";
import { Field } from "@base-ui/react/field";
import type { FieldValidityState } from "./fieldTypes";
import type { ReactNode } from "react";

type BaseFieldValidityProps = {
  /** Renders anything from the field's validity, e.g. a custom message or an icon. */
  children: (state: FieldValidityState) => ReactNode,
};

/** Renders its `children` function with the field's validity. Renders no element of its own. */
const BaseFieldValidity = ({ children }: BaseFieldValidityProps) => <Field.Validity>{children}</Field.Validity>;

export default BaseFieldValidity;
