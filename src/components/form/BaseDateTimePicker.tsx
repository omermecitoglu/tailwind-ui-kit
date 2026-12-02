"use client";
import { cn } from "cn";
import { type ComponentProps, useState } from "react";
import SubmittedValueControl from "./SubmittedValueControl";
import { isoToLocal, localToIso } from "./dateTimeLocal";
import { type InputSize, inputBaseClasses, inputSizeClasses } from "./inputSizes";
import useFieldConstraints from "./useFieldConstraints";
import type { FieldState } from "./fieldTypes";
import type { RenderProp } from "../../utils/render";

type BaseDateTimePickerProps = Omit<
  ComponentProps<"input">,
  "type" | "size" | "name" | "value" | "defaultValue" | "onChange" | "min" | "max"
> & {
  /** The name to submit under, outside a `BaseField`. Inside one, the field's name is used. */
  name?: string,
  /** The value as an ISO 8601 instant (`2026-11-30T11:00:00.000Z`), for a controlled picker. `null` is empty. */
  value?: string | null,
  /** The initial value as an ISO 8601 instant, for an uncontrolled picker. */
  defaultValue?: string | null,
  /**
   * Called with the new value as an ISO 8601 instant in UTC, and the DOM event that changed it.
   * `null` when the input is empty or incomplete.
   */
  onValueChange?: (value: string | null, event: Event) => void,
  /** The same sizes as `BaseInput`. */
  size?: InputSize,
  /** The visible input, e.g. your themed `BaseInput`. Defaults to a plain `<input>`. */
  render?: RenderProp<"input", FieldState>,
};

/**
 * A date and time input that shows the browser's local time and submits an ISO 8601 instant in UTC.
 * The visible `datetime-local` input renders empty on the server and fills in on hydration, since the server
 * doesn't know the browser's time zone. Inside a `BaseField`, it takes the field's name and `required`.
 */
const BaseDateTimePicker = ({
  value,
  defaultValue = null,
  onValueChange,
  size = "md",
  className,
  ...otherProps
}: BaseDateTimePickerProps) => {
  const { required } = useFieldConstraints();
  const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue);
  const isoValue = value === undefined ? uncontrolledValue : value;

  return (
    <SubmittedValueControl
      required={required}
      {...otherProps}
      type="datetime-local"
      submittedValue={isoValue ?? ""}
      displayedValue={isoToLocal(isoValue)}
      onDisplayedValueChange={(local, event) => {
        const nextValue = localToIso(local);
        if (value === undefined) setUncontrolledValue(nextValue);
        onValueChange?.(nextValue, event);
      }}
      clientOnlyDisplay
      className={cn(inputSizeClasses(size), inputBaseClasses, className)}
    />
  );
};

export default BaseDateTimePicker;
