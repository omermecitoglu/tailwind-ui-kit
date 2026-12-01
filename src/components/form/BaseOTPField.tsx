"use client";
import { OTPField } from "@base-ui/react/otp-field";
import { cn } from "cn";
import { type ComponentProps, Fragment, type ReactNode, useId } from "react";
import { type RenderProp, useRender } from "../../utils/render";
import BaseOTPFieldInput from "./BaseOTPFieldInput";
import BaseOTPFieldSeparator from "./BaseOTPFieldSeparator";
import type { InputSize } from "./inputSizes";
import type { OTPFieldInputState, OTPFieldState, OTPFieldValidationType } from "./otpFieldTypes";
import type { SeparatorState } from "../layout/BaseSeparator";

type BaseOTPFieldProps = Omit<ComponentProps<"div">, "children" | "defaultValue" | "onChange" | "id" | "inputMode"> & {
  render?: RenderProp<"div", OTPFieldState>,
  /** The number of slots. */
  length: number,
  /** The first slot's `id` (the others get `{id}-2`, `{id}-3`, …). Generated when a `label` needs it. */
  id?: string,
  /** The code, controlled. */
  value?: string,
  /** The initial code, uncontrolled. */
  defaultValue?: string,
  /** Called with the new code and the DOM event that changed it (typing, deleting, pasting or a key). */
  onValueChange?: (value: string, event: Event) => void,
  /** Called with the typed or pasted text when some of its characters are rejected, before the value updates. */
  onValueInvalid?: (value: string, event: Event) => void,
  /** Called when every slot is filled, or when a full code is pasted again. Runs right before `autoSubmit` submits. */
  onValueComplete?: (value: string, event: Event) => void,
  /** Which characters the slots accept. @default "numeric" */
  validationType?: OTPFieldValidationType,
  /** Changes the value after filtering (e.g. `value => value.toUpperCase()`). It should give the same result when run twice. */
  normalizeValue?: (value: string) => string,
  /** Hides the entered characters like a password. @default false */
  mask?: boolean,
  /** The virtual keyboard hint. Defaults to `"numeric"` for numeric codes and `"text"` otherwise. */
  inputMode?: ComponentProps<"input">["inputMode"],
  /** Submits the owning form when every slot is filled. @default false */
  autoSubmit?: boolean,
  /** The first slot's `autocomplete`. @default "one-time-code" */
  autoComplete?: string,
  required?: boolean,
  disabled?: boolean,
  readOnly?: boolean,
  /** Submitted name. Inside a `BaseFormField`, the field's name is used. */
  name?: string,
  /** The `id` of a `<form>` to submit with, when the field isn't inside it. */
  form?: string,
  /** `BaseInput`'s sizes: each slot is a square as tall as an input of that size. */
  size?: InputSize,
  /** A visible `<label>` above the slots. Not needed inside a `BaseFormField`, whose `label` names the field. */
  label?: ReactNode,
  /** Classes for the `<label>`. */
  labelClassName?: string,
  renderLabel?: RenderProp<"label">,
  /** Classes for the `<div>` holding the slots in a row. */
  slotsClassName?: string,
  renderSlots?: RenderProp<"div">,
  /** Classes for every slot `<input>`. */
  inputClassName?: string,
  renderInput?: RenderProp<"input", OTPFieldInputState>,
  /**
   * Names the slots after the first one, which the label names.
   * @default (index, length) => `Character ${index + 1} of ${length}`
   */
  getSlotLabel?: (index: number, length: number) => string,
  /** Splits the slots into groups of this many, with a separator between them. */
  groupSize?: number,
  /** The separator's content, e.g. `–`. */
  separator?: ReactNode,
  /** Classes for the separator `<div>`. */
  separatorClassName?: string,
  renderSeparator?: RenderProp<"div", SeparatorState>,
  /**
   * Lays out the parts yourself (`BaseOTPField.Input`, `.Separator`).
   * When given, the built-in label and slots aren't rendered.
   */
  children?: ReactNode,
};

type OTPFieldLabelProps = ComponentProps<"label"> & { render?: RenderProp<"label"> };

const OTPFieldLabel = ({ render, ...props }: OTPFieldLabelProps) => useRender({
  defaultTagName: "label",
  render,
  props,
});

type OTPFieldSlotsProps = ComponentProps<"div"> & { render?: RenderProp<"div"> };

const OTPFieldSlots = ({ render, className, ...props }: OTPFieldSlotsProps) => useRender({
  defaultTagName: "div",
  render,
  props: { ...props, className: cn("flex", "items-center", "gap-2", className) },
});

const defaultSlotLabel = (index: number, length: number) => `Character ${index + 1} of ${length}`;

/**
 * A one-time code input: one slot per character. Renders a `<div>` with `role="group"`,
 * the label on top and the slots in a row below. A hidden input submits the whole code.
 */
const BaseOTPField = ({
  id,
  length,
  onValueChange,
  onValueInvalid,
  onValueComplete,
  size = "md",
  label,
  labelClassName,
  renderLabel,
  slotsClassName,
  renderSlots,
  inputClassName,
  renderInput,
  getSlotLabel = defaultSlotLabel,
  groupSize,
  separator,
  separatorClassName,
  renderSeparator,
  className,
  children,
  ...otherProps
}: BaseOTPFieldProps) => {
  const generatedId = useId();
  const hasLabel = typeof label !== "undefined";
  const inputId = id ?? (hasLabel && !children ? generatedId : undefined);
  return (
    <OTPField.Root
      {...otherProps}
      id={inputId}
      length={length}
      onValueChange={onValueChange && ((value, details) => onValueChange(value, details.event))}
      onValueInvalid={onValueInvalid && ((value, details) => onValueInvalid(value, details.event))}
      onValueComplete={onValueComplete && ((value, details) => onValueComplete(value, details.event))}
      className={cn("flex", "flex-col", "items-start", "gap-1", className)}
    >
      {children ?? (
        <>
          {hasLabel && (
            <OTPFieldLabel htmlFor={inputId} render={renderLabel} className={labelClassName}>
              {label}
            </OTPFieldLabel>
          )}
          <OTPFieldSlots render={renderSlots} className={slotsClassName}>
            {Array.from({ length }, (_, index) => (
              <Fragment key={index}>
                {index > 0 && groupSize !== undefined && groupSize > 0 && index % groupSize === 0 && (
                  <BaseOTPFieldSeparator render={renderSeparator} className={separatorClassName}>
                    {separator}
                  </BaseOTPFieldSeparator>
                )}
                <BaseOTPFieldInput
                  size={size}
                  aria-label={index > 0 ? getSlotLabel(index, length) : undefined}
                  render={renderInput}
                  className={inputClassName}
                />
              </Fragment>
            ))}
          </OTPFieldSlots>
        </>
      )}
    </OTPField.Root>
  );
};

export default Object.assign(BaseOTPField, {
  Input: BaseOTPFieldInput,
  Separator: BaseOTPFieldSeparator,
});
