"use client";
import BaseFieldControl from "./BaseFieldControl";
import BaseFieldDescription from "./BaseFieldDescription";
import BaseFieldErrors from "./BaseFieldErrors";
import BaseFieldItem from "./BaseFieldItem";
import BaseFieldLabel from "./BaseFieldLabel";
import BaseFieldRoot from "./BaseFieldRoot";
import BaseFieldValidity from "./BaseFieldValidity";

/**
 * A form field built from parts, in any order: `BaseField.Label`, `.Description`, `.Control`, `.Errors`,
 * `.Item` and `.Validity`. Its `schema` gives the control its HTML constraints.
 * Controls that aren't a single `<input>` go inside it directly, and read the constraints with `useFieldConstraints`.
 */
const BaseField = Object.assign(BaseFieldRoot, {
  Label: BaseFieldLabel,
  Description: BaseFieldDescription,
  Control: BaseFieldControl,
  Errors: BaseFieldErrors,
  Item: BaseFieldItem,
  Validity: BaseFieldValidity,
});

export default BaseField;
