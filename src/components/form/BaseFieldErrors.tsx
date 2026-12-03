"use client";
import { use } from "react";
import ClientSideError from "./ClientSideError";
import { FieldContext } from "./FieldContext";
import ServerSideError from "./ServerSideError";
import type { FieldState } from "./fieldTypes";
import type { RenderProp } from "../../utils/render";

type BaseFieldErrorsProps = {
  /** Style the messages. Each error is its own element (a `<div>` by default). */
  render?: RenderProp<"div", FieldState>,
  /** Classes for each message. */
  className?: string,
};

/**
 * The field's error messages: the browser's validity errors (`valueMissing`, `tooShort`, …) and the server's
 * `fieldErrors[name]`, all passed through `BaseForm`'s `formatMessage`.
 */
const BaseFieldErrors = ({ render, className }: BaseFieldErrorsProps) => {
  const field = use(FieldContext);
  if (!field) return null;
  return (
    <>
      <ClientSideError constraints={field.constraints} render={render} className={className} />
      <ServerSideError name={field.name} render={render} className={className} />
    </>
  );
};

export default BaseFieldErrors;
