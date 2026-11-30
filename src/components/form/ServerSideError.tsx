"use client";
import { Field } from "@base-ui/react/field";
import { type ComponentProps, use } from "react";
import { FormContext } from "./FormContext";

type ServerSideErrorProps = {
  name: string,
  render?: ComponentProps<typeof Field.Error>["render"],
};

const ServerSideError = ({
  name,
  render,
}: ServerSideErrorProps) => {
  const { fieldErrors, formatMessage } = use(FormContext);
  const errors = Object.hasOwn(fieldErrors, name) ? fieldErrors[name] : [];
  return errors.map((error, index) => (
    <Field.Error key={`${index}:${error.code}`} match render={render}>
      {formatMessage(error.code, error.params)}
    </Field.Error>
  ));
};

export default ServerSideError;
