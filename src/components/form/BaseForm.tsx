"use client";
import { Form } from "@base-ui/react/form";
import { type ComponentPropsWithoutRef, Fragment, startTransition, useActionState, useRef } from "react";
import { type FormSnapshot, getDirtyFormData, getFormSnapshot } from "../../utils/dirty-form";
import { type DisplayedFormMessage, FormContext, type MessageFormatter } from "./FormContext";
import useRefreshedDefaults from "./useRefreshedDefaults";
import type { FieldError, FormAction, FormActionState } from "@omer-x/next-form-actions";

export type BaseFormProps<Data> = Omit<ComponentPropsWithoutRef<"form">, "action"> & {
  action: FormAction<Data>,
  formatMessage?: MessageFormatter,
  defaultValues?: Record<string, unknown>,
  onlyDirty?: boolean,
  resetOnSuccess?: boolean,
  onResult?: (result: FormActionState<Data>) => void,
};

type Submission = {
  formData: FormData,
  /** Every field as it was sent, to tell later edits apart from saved ones. */
  snapshot: FormSnapshot,
};

type SubmissionState<Data> = {
  result: FormActionState<Data>,
  submissionId: number,
  resetCount: number,
};

const INITIAL_STATE: SubmissionState<never> = { result: { status: "idle" }, submissionId: 0, resetCount: 0 };

const NO_FIELD_ERRORS: Record<string, FieldError[]> = {};

const formatAsIs: MessageFormatter = (code, _params, context) => (context?.field ? `${context.field}: ${code}` : code);

const BaseForm = <Data,>({
  action,
  formatMessage = formatAsIs,
  defaultValues = {},
  onlyDirty = false,
  resetOnSuccess = false,
  onResult,
  onSubmit,
  children,
  ...otherProps
}: BaseFormProps<Data>) => {
  // `onResult` is called here, not from an effect, so it runs once per completed submission
  // (even when two results are identical) and never on mount.
  const submit = async (
    previous: SubmissionState<Data>,
    { formData, snapshot }: Submission,
  ): Promise<SubmissionState<Data>> => {
    const result = await action(previous.result, formData);
    if (result.status === "success") markSaved(snapshot);
    onResult?.(result);
    return {
      result,
      submissionId: previous.submissionId + 1,
      resetCount: resetOnSuccess && result.status === "success" ? previous.resetCount + 1 : previous.resetCount,
    };
  };
  const [{ result: state, submissionId, resetCount }, formAction, pending] = useActionState(submit, INITIAL_STATE);
  const formRef = useRef<HTMLFormElement>(null);
  const {
    refreshCount,
    getMountedDefaults,
    markSaved,
  } = useRefreshedDefaults(formRef, defaultValues, resetCount, submissionId);
  const fieldsRef = useRef<Set<string>>(new Set());

  const registerField = (fieldName: string) => {
    fieldsRef.current.add(fieldName);
  };

  const unregisterField = (fieldName: string) => {
    fieldsRef.current.delete(fieldName);
  };

  const fieldErrors = state.status === "failure" ? state.fieldErrors : NO_FIELD_ERRORS;

  // Errors of mounted fields go to Base UI, which marks those fields invalid.
  const mountedFieldErrors: Record<string, string[]> = {};
  // Errors with no mounted field (a schema field missing from the form, or an object-level
  // refine without a path under the "" key) are shown as form-level messages instead.
  const messages: DisplayedFormMessage[] = [];

  if (state.status === "failure" && state.message) {
    messages.push({ key: "message", type: state.message.type, text: formatMessage(state.message.text) });
  }

  for (const [fieldName, errors] of Object.entries(fieldErrors)) {
    if (fieldsRef.current.has(fieldName)) {
      mountedFieldErrors[fieldName] = errors.map(error => formatMessage(error.code, error.params));
    } else {
      // Name the field, so the message says which one failed. The "" key has no field to name.
      const context = fieldName ? { field: fieldName } : undefined;
      errors.forEach((error, index) => {
        const text = formatMessage(error.code, error.params, context);
        messages.push({ key: `field:${fieldName}:${index}`, type: "error", text });
      });
    }
  }

  return (
    <Form
      {...otherProps}
      ref={formRef}
      errors={mountedFieldErrors}
      onSubmit={e => {
        e.stopPropagation(); // fixes nested forms
        onSubmit?.(e);
        if (e.defaultPrevented) return;
        // Submitting through `<form action>` makes React reset the form afterwards (#4),
        // which puts controlled checkboxes and selects back to their first rendered values.
        e.preventDefault();
        const form = e.currentTarget;
        const formData = onlyDirty
          ? getDirtyFormData(form, getMountedDefaults())
          : new FormData(form, (e.nativeEvent as SubmitEvent).submitter);
        const snapshot = getFormSnapshot(form);
        startTransition(() => formAction({ formData, snapshot }));
      }}
    >
      <FormContext
        value={{ result: state, fieldErrors, messages, submissionId, formatMessage, pending, registerField, unregisterField }}
      >
        {/* Remounting resets every field, including the state of controlled components inside the form */}
        <Fragment key={`${resetCount}:${refreshCount}`}>
          {children}
        </Fragment>
      </FormContext>
    </Form>
  );
};

export default BaseForm;
