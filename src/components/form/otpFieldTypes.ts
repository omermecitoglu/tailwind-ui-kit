/** Which characters the slots accept. `"none"` accepts any character. */
export type OTPFieldValidationType = "numeric" | "alpha" | "alphanumeric" | "none";

/** The state the OTP field root gets in its render function. */
export type OTPFieldState = {
  /** The entered code. */
  value: string,
  /** The number of slots. */
  length: number,
  /** Every slot is filled. */
  complete: boolean,
  required: boolean,
  disabled: boolean,
  readOnly: boolean,
  /** A slot has lost focus at least once (inside a `BaseFormField`). */
  touched: boolean,
  /** The value differs from the initial one (inside a `BaseFormField`). */
  dirty: boolean,
  /** `null` until the field is validated (inside a `BaseFormField`). */
  valid: boolean | null,
  /** At least one slot has a character. */
  filled: boolean,
  /** A slot has focus. */
  focused: boolean,
};

/** The state every slot gets in its render function. */
export type OTPFieldInputState = Omit<OTPFieldState, "value" | "filled"> & {
  /** The slot's position, from `0`. */
  index: number,
  /** The character in this slot, `""` when empty. */
  value: string,
  /** This slot has a character. */
  filled: boolean,
};
