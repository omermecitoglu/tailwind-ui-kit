"use client";
import { Field } from "@base-ui/react/field";
import { getErrorMessagePayload } from "@omer-x/zod-to-form-constraints";
import { use } from "react";
import { FormContext } from "./FormContext";
import type { FieldState } from "./fieldTypes";
import type { RenderProp } from "../../utils/render";
import type { ZodType } from "zod";

type ValidityStateName = Exclude<keyof ValidityState, "valid" | "customError">;

const VALIDITY_STATES: ValidityStateName[] = [
  "valueMissing",
  "typeMismatch",
  "patternMismatch",
  "tooShort",
  "tooLong",
  "rangeUnderflow",
  "rangeOverflow",
  "stepMismatch",
  "badInput",
];

// Same names as the params of Zod's `too_small` / `too_big`, so translations can share wording.
const PARAM_NAMES: Partial<Record<ValidityStateName, string>> = {
  tooShort: "minimum",
  rangeUnderflow: "minimum",
  tooLong: "maximum",
  rangeOverflow: "maximum",
};

type FormattedErrorProps = {
  schema: ZodType,
  state: ValidityStateName,
};

// A component, so `formatMessage` only runs when the error is actually shown.
const FormattedError = ({ schema, state }: FormattedErrorProps) => {
  const { formatMessage } = use(FormContext);
  const paramName = PARAM_NAMES[state];
  if (!paramName) return formatMessage(state);
  return formatMessage(state, { [paramName]: getErrorMessagePayload(schema, state) });
};

type ClientSideErrorProps = {
  schema: ZodType,
  render?: RenderProp<"div", FieldState>,
  className?: string,
};

const ClientSideError = ({
  schema,
  render,
  className,
}: ClientSideErrorProps) => VALIDITY_STATES.map(state => (
  <Field.Error key={state} match={state} render={render} className={className}>
    <FormattedError schema={schema} state={state} />
  </Field.Error>
));

export default ClientSideError;
