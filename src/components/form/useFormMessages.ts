import { use } from "react";
import { FormContext } from "./FormContext";

/**
 * Returns the form-level messages of the latest result of the surrounding `BaseForm`:
 * the action's message, plus field errors that have no field in the form.
 * `submissionId` changes once per completed submission, e.g. to fire toasts only once.
 */
export default function useFormMessages() {
  const { messages, submissionId } = use(FormContext);
  return { messages, submissionId };
}
