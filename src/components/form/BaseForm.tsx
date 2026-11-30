"use client";
import { Form } from "@base-ui/react/form";
import { type ComponentProps, type ComponentPropsWithoutRef, startTransition, useActionState, useRef } from "react";
import { getDirtyFormData } from "../../utils/dirty-form";
import JustDiv from "../elements/JustDiv";
import { FormContext, type MessageFormatter } from "./FormContext";
import type { FieldError, FormAction, FormActionState, FormMessage } from "@omer-x/next-form-actions";

type BaseFormProps<Data> = Omit<ComponentPropsWithoutRef<"form">, "action"> & {
  action: FormAction<Data>,
  formatMessage?: MessageFormatter,
  defaultValues?: Record<string, unknown>,
  onlyDirty?: boolean,
  renderMessages?: ComponentProps<typeof JustDiv>["render"],
  onResult?: (result: FormActionState<Data>) => void,
};

type DisplayedMessage = {
  key: string,
  type: FormMessage["type"],
  text: string,
};

const NO_FIELD_ERRORS: Record<string, FieldError[]> = {};

const formatAsIs: MessageFormatter = code => code;

const BaseForm = <Data,>({
  action,
  formatMessage = formatAsIs,
  defaultValues = {},
  onlyDirty = false,
  renderMessages,
  onResult,
  onSubmit,
  children,
  ...otherProps
}: BaseFormProps<Data>) => {
  // `onResult` is called here, not from an effect, so it runs once per completed submission
  // (even when two results are identical) and never on mount.
  const [state, formAction, pending] = useActionState<FormActionState<Data>, FormData>(async (previousState, formData) => {
    const result = await action(previousState, formData);
    onResult?.(result);
    return result;
  }, { status: "idle" });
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
  const messages: DisplayedMessage[] = [];

  if (state.status === "failure" && state.message) {
    messages.push({ key: "message", type: state.message.type, text: formatMessage(state.message.text) });
  }

  for (const [fieldName, errors] of Object.entries(fieldErrors)) {
    const texts = errors.map(error => formatMessage(error.code, error.params));
    if (fieldsRef.current.has(fieldName)) {
      mountedFieldErrors[fieldName] = texts;
    } else {
      texts.forEach((text, index) => {
        messages.push({ key: `field:${fieldName}:${index}`, type: "error", text });
      });
    }
  }

  return (
    <Form
      {...otherProps}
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
          ? getDirtyFormData(form, defaultValues)
          : new FormData(form, (e.nativeEvent as SubmitEvent).submitter);
        startTransition(() => formAction(formData));
      }}
    >
      {messages.map(message => (
        <JustDiv key={message.key} data-message-type={message.type} render={renderMessages}>
          {message.text}
        </JustDiv>
      ))}
      <FormContext value={{ fieldErrors, formatMessage, pending, registerField, unregisterField }}>
        {children}
      </FormContext>
    </Form>
  );
};

export default BaseForm;
