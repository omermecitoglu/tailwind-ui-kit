"use client";
import { Field } from "@base-ui/react/field";
import { use } from "react";
import { FormContext } from "./FormContext";
import type { FieldState } from "./fieldTypes";
import type { RenderProp } from "../../utils/render";

type ServerSideErrorProps = {
  name: string,
  render?: RenderProp<"div", FieldState>,
  className?: string,
};

const ServerSideError = ({
  name,
  render,
  className,
}: ServerSideErrorProps) => {
  const { fieldErrors, formatMessage } = use(FormContext);
  const errors = Object.hasOwn(fieldErrors, name) ? fieldErrors[name] : [];
  return errors.map((error, index) => (
    <Field.Error key={`${index}:${error.code}`} match render={render} className={className}>
      {formatMessage(error.code, error.params)}
    </Field.Error>
  ));
};

export default ServerSideError;
