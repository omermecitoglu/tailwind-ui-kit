import { createContext } from "react";
import type { ZodType } from "zod";

/** The name and schema of the surrounding `BaseField`, read by its parts. */
export const FieldContext = createContext<{ name: string, schema: ZodType } | null>(null);
