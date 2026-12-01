import { Field } from "@base-ui/react/field";
import { getFieldConstraints } from "@omer-x/zod-to-form-constraints";
import { cn } from "cn";
import ClientSideError from "./ClientSideError";
import FieldRoot from "./FieldRoot";
import ServerSideError from "./ServerSideError";
import type { ComponentProps } from "react";
import type { ZodType } from "zod";

type BaseFormFieldProps = {
  schema: ZodType,
  name: string,
  label?: string,
  control?: ComponentProps<typeof Field.Control>["render"],
  renderLabel?: ComponentProps<typeof Field.Label>["render"],
  renderErrors?: ComponentProps<typeof Field.Error>["render"],
  className?: string,
};

const BaseFormField = ({
  schema,
  name,
  label,
  control,
  renderLabel,
  renderErrors,
  className,
}: BaseFormFieldProps) => (
  <FieldRoot name={name} className={cn("flex w-full flex-col items-start gap-1", className)}>
    {typeof label !== "undefined" && (
      <Field.Label render={renderLabel}>
        {label}
      </Field.Label>
    )}
    {/* Field.Control registers the control with Base UI's Form, which validates it on submit (#65) */}
    <Field.Control name={name} render={control} {...getFieldConstraints(schema)} />
    <ClientSideError schema={schema} render={renderErrors} />
    <ServerSideError name={name} render={renderErrors} />
  </FieldRoot>
);

export default BaseFormField;
