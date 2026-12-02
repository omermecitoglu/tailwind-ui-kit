"use client";
import { getFieldConstraints } from "@omer-x/zod-to-form-constraints";
import { use, useMemo } from "react";
import { FieldContext } from "./FieldContext";
import type { FieldConstraints } from "./fieldTypes";

/**
 * Returns the native constraints (`required`, `minLength`, `min`, …) read from the surrounding `BaseField`'s schema.
 * Use it in controls that aren't a single `<input>` and pass on the ones the control supports.
 * Returns `{}` outside a field.
 */
const useFieldConstraints = (): FieldConstraints => {
  const field = use(FieldContext);
  const schema = field?.schema;
  return useMemo(() => (schema ? getFieldConstraints(schema) : {}), [schema]);
};

export default useFieldConstraints;
