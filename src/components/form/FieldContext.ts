import { createContext } from "react";
import type { FieldConstraints } from "./fieldTypes";

/** The name and constraints of the surrounding `BaseField`, read by its parts. */
export const FieldContext = createContext<{ name: string, constraints: FieldConstraints } | null>(null);
