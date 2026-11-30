"use client";
import { Form } from "@base-ui/react/form";
import { type ComponentProps, type ComponentPropsWithoutRef, startTransition, useActionState, useEffect, useRef } from "react";
import { getDirtyFormData } from "../../utils/dirty-form";
import JustDiv from "../elements/JustDiv";
import { FormContext } from "./FormContext";

type BaseFormProps = Omit<ComponentPropsWithoutRef<"form">, "action"> & {
  action: (initialState: unknown, formData: FormData) => Promise<Record<string, string>>,
  defaultValues?: Record<string, unknown>,
  onlyDirty?: boolean,
  messages?: Partial<Record<string, string>>,
  renderMessages?: ComponentProps<typeof JustDiv>["render"],
  onStateChange?: (state: Record<string, string>) => void,
};

const BaseForm = ({
  action,
  defaultValues = {},
  onlyDirty = false,
  messages: messageTranslations = {},
  renderMessages,
  onStateChange,
  onSubmit,
  children,
  ...otherProps
}: BaseFormProps) => {
  const [state, formAction, pending] = useActionState(action, {});
  const fieldsRef = useRef<Set<string>>(new Set());
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    onStateChange?.(state);
  }, [state]);

  const getFieldMessage = (fieldName: string) => {
    if (fieldName in state) {
      return state[fieldName];
    }
    return null;
  };

  const registerField = (fieldName: string) => {
    fieldsRef.current.add(fieldName);
  };

  const unregisterField = (fieldName: string) => {
    fieldsRef.current.delete(fieldName);
  };

  const { formMessages, fieldMessages } = Object.keys(state).reduce((bundle, key) => {
    if (fieldsRef.current.has(key)) {
      return { ...bundle, fieldMessages: { ...bundle.fieldMessages, [key]: state[key] } };
    }
    return { ...bundle, formMessages: { ...bundle.formMessages, [key]: state[key] } };
  }, {
    formMessages: {} as Record<string, string>,
    fieldMessages: {} as Record<string, string>,
  });

  return (
    <Form
      {...otherProps}
      ref={formRef}
      errors={fieldMessages}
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
      {Object.entries(formMessages).map(([messageKey, message]) => (
        <JustDiv
          key={messageKey}
          data-message-type={messageKey.startsWith("[") ? messageKey.replace(/^\[|\]$/g, "") : "default"}
          render={renderMessages}
        >
          {messageTranslations[message] || message}
        </JustDiv>
      ))}
      <FormContext value={{ getFieldMessage, messageTranslations, pending, registerField, unregisterField }}>
        {children}
      </FormContext>
    </Form>
  );
};

export default BaseForm;
