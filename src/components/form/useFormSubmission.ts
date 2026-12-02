import { use } from "react";
import { FormContext } from "./FormContext";
import type { FormActionState } from "@omer-x/next-form-actions";

/**
 * Returns the submission state of the surrounding `BaseForm`:
 * - `pending`: whether the form is submitting (the value submit buttons use).
 * - `result`: the latest result of the action (`{ status: "idle" }` before the first submission).
 * - `submissionId`: changes once per completed submission.
 *
 * `Data` is what the form's action returns on success. The context can't carry the form's type,
 * so the caller states it, like with `useActionState`.
 */
export default function useFormSubmission<Data = unknown>() {
  const { pending, result, submissionId } = use(FormContext);
  return { pending, result: result as FormActionState<Data>, submissionId };
}
