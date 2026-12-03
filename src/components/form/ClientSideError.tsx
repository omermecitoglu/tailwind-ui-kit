"use client";
import { Field } from "@base-ui/react/field";
import { use } from "react";
import { FormContext } from "./FormContext";
import type { FieldConstraints, FieldState } from "./fieldTypes";
import type { RenderProp } from "../../utils/render";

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
const PARAMS: Partial<Record<ValidityStateName, { name: string, constraint: keyof FieldConstraints }>> = {
  tooShort: { name: "minimum", constraint: "minLength" },
  rangeUnderflow: { name: "minimum", constraint: "min" },
  tooLong: { name: "maximum", constraint: "maxLength" },
  rangeOverflow: { name: "maximum", constraint: "max" },
};

type FormattedErrorProps = {
  constraints: FieldConstraints,
  state: ValidityStateName,
};

// A component, so `formatMessage` only runs when the error is actually shown.
const FormattedError = ({ constraints, state }: FormattedErrorProps) => {
  const { formatMessage } = use(FormContext);
  const param = PARAMS[state];
  if (!param) return formatMessage(state);
  return formatMessage(state, { [param.name]: constraints[param.constraint] ?? null });
};

type ClientSideErrorProps = {
  constraints: FieldConstraints,
  render?: RenderProp<"div", FieldState>,
  className?: string,
};

const ClientSideError = ({
  constraints,
  render,
  className,
}: ClientSideErrorProps) => VALIDITY_STATES.map(state => (
  <Field.Error key={state} match={state} render={render} className={className}>
    <FormattedError constraints={constraints} state={state} />
  </Field.Error>
));

export default ClientSideError;
