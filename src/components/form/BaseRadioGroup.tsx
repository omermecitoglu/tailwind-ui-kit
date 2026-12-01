"use client";
import { Field } from "@base-ui/react/field";
import { RadioGroup } from "@base-ui/react/radio-group";
import { cn } from "cn";
import { type ComponentProps, type Ref, use } from "react";
import { InsideFieldContext } from "./InsideFieldContext";
import type { RenderProp } from "../../utils/render";

export type RadioGroupState = {
  disabled: boolean,
  readOnly: boolean,
  required: boolean,
};

type BaseRadioGroupProps = Omit<ComponentProps<"div">, "onChange" | "defaultValue"> & {
  render?: RenderProp<"div", RadioGroupState>,
  /** Submitted name of the group. The selected radio's `value` is sent under it. */
  name?: string,
  /** The `value` of the selected radio, when controlled. */
  value?: string,
  /** The `value` of the radio selected at first. */
  defaultValue?: string,
  /** Called with the selected radio's `value` and the DOM event that changed it. */
  onValueChange?: (value: string, event: Event) => void,
  disabled?: boolean,
  readOnly?: boolean,
  /** The user must select a radio before the form submits. */
  required?: boolean,
  /** The `id` of a `<form>` to submit with, when the group isn't inside it. */
  form?: string,
  /** A ref to the hidden `<input>` of the selected (or first enabled) radio. */
  inputRef?: Ref<HTMLInputElement>,
};

const BaseRadioGroup = ({
  onValueChange,
  className,
  ...otherProps
}: BaseRadioGroupProps) => {
  const group = (
    <RadioGroup<string>
      {...otherProps}
      onValueChange={onValueChange && ((value, details) => onValueChange(value, details.event))}
      className={cn("flex flex-col gap-2", className)}
    />
  );
  if (use(InsideFieldContext)) return group;
  // Each `BaseRadio` labels itself with a Field.Item, which needs a surrounding field.
  // `contents` keeps the wrapper out of the layout.
  return (
    <Field.Root className="contents">
      {group}
    </Field.Root>
  );
};

export default BaseRadioGroup;
