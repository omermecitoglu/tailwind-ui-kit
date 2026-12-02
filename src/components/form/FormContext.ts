import { createContext } from "react";
import type { FieldError, FormActionState, FormMessage } from "@omer-x/next-form-actions";

/**
 * Turns an error code (a server error code, a browser validity state or a form message text)
 * and its params into display text.
 */
export type MessageFormatter = (code: string, params?: Record<string, unknown>) => string;

/**
 * A form-level message of the latest result, already formatted.
 */
export type DisplayedFormMessage = {
  /**
   * Stable within one result, for use as a React key.
   */
  key: string,
  type: FormMessage["type"],
  text: string,
};

interface FormContextInterface {
  result: FormActionState<unknown>,
  fieldErrors: Record<string, FieldError[]>,
  messages: DisplayedFormMessage[],
  submissionId: number,
  formatMessage: MessageFormatter,
  pending: boolean,
  registerField: (fieldName: string) => void,
  unregisterField: (fieldName: string) => void,
}

export const FormContext = createContext<FormContextInterface>({
  result: { status: "idle" },
  fieldErrors: {},
  messages: [],
  submissionId: 0,
  formatMessage: code => code,
  pending: false,
  registerField: () => null,
  unregisterField: () => null,
});
