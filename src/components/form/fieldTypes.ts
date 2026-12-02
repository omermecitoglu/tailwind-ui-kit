import type { ComponentProps } from "react";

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

/** What `BaseField.Validity` passes to its `children`. */
export type FieldValidityState = {
  /** The control's `ValidityState` flags. `valid` is `null` until the field is validated. */
  validity: {
    badInput: boolean,
    customError: boolean,
    patternMismatch: boolean,
    rangeOverflow: boolean,
    rangeUnderflow: boolean,
    stepMismatch: boolean,
    tooLong: boolean,
    tooShort: boolean,
    typeMismatch: boolean,
    valueMissing: boolean,
    valid: boolean | null,
  },
  /** The browser's message for the first error. */
  error: string,
  errors: string[],
  value: unknown,
  initialValue: unknown,
};
