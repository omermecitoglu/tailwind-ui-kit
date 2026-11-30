import { createContext } from "react";
import type { FieldError } from "@omer-x/next-form-actions";

/**
 * Turns an error code (a server error code, a browser validity state or a form message text)
 * and its params into display text.
 */
export type MessageFormatter = (code: string, params?: Record<string, unknown>) => string;

interface FormContextInterface {
  fieldErrors: Record<string, FieldError[]>,
  formatMessage: MessageFormatter,
  pending: boolean,
  registerField: (fieldName: string) => void,
  unregisterField: (fieldName: string) => void,
}

export const FormContext = createContext<FormContextInterface>({
  fieldErrors: {},
  formatMessage: code => code,
  pending: false,
  registerField: () => null,
  unregisterField: () => null,
});
