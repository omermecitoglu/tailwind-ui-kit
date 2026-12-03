import { getFieldConstraints as readConstraints } from "@omer-x/zod-to-form-constraints";
import type { FieldConstraints } from "./fieldTypes";
import type { ZodType } from "zod";

/**
 * Reads a Zod schema's native constraints (`required`, `minLength`, `min`, …).
 * Plain function, so it runs in server components: pass its result to a field's `constraints`.
 */
const getFieldConstraints = (schema: ZodType): FieldConstraints => readConstraints(schema);

export default getFieldConstraints;
