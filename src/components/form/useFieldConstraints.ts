"use client";
import { use } from "react";
import { FieldContext } from "./FieldContext";
import type { FieldConstraints } from "./fieldTypes";

/**
 * Returns the native constraints (`required`, `minLength`, `min`, …) of the surrounding `BaseField`.
 * Use it in controls that aren't a single `<input>` and pass on the ones the control supports.
 * Returns `{}` outside a field.
 */
const useFieldConstraints = (): FieldConstraints => use(FieldContext)?.constraints ?? {};

export default useFieldConstraints;
