"use client";
import { Checkbox } from "@base-ui/react/checkbox";
import { cn } from "cn";
import { type ComponentProps, type ReactNode, type Ref } from "react";
import type { RenderProp } from "../../utils/render";

export type CheckboxState = {
  checked: boolean,
  disabled: boolean,
  readOnly: boolean,
  required: boolean,
  indeterminate: boolean,
};

type BaseCheckboxProps = Omit<ComponentProps<"span">, "onChange" | "defaultChecked" | "defaultValue"> & {
  label: ReactNode,
  render?: RenderProp<"span", CheckboxState>,
  /** Classes for the `<label>` around the checkbox and its text. */
  labelClassName?: string,
  /** Shown inside the box when checked. */
  icon?: ReactNode,
  /** Shown inside the box when indeterminate. Falls back to `icon`. */
  indeterminateIcon?: ReactNode,
  renderIndicator?: RenderProp<"span", CheckboxState>,
  /** Keep the indicator in the DOM when unchecked, e.g. to animate it out with CSS. */
  keepIndicatorMounted?: boolean,
  name?: string,
  /** Submitted when checked. */
  value?: string,
  /** Submitted when unchecked. */
  uncheckedValue?: string,
  checked?: boolean,
  defaultChecked?: boolean,
  /** Shows the mixed state. It doesn't change `checked`. */
  indeterminate?: boolean,
  /** Called with the new state and the DOM event that changed it. */
  onCheckedChange?: (checked: boolean, event: Event) => void,
  disabled?: boolean,
  readOnly?: boolean,
  required?: boolean,
  /** The `id` of a `<form>` to submit with, when the checkbox isn't inside it. */
  form?: string,
  /** A ref to the hidden `<input>` that holds the value. */
  inputRef?: Ref<HTMLInputElement>,
  /** Set to `true` when `render` renders a `<button>`. */
  nativeButton?: boolean,
};

const BaseCheckbox = ({
  label,
  labelClassName,
  icon,
  indeterminateIcon,
  renderIndicator,
  keepIndicatorMounted,
  onCheckedChange,
  value = "true",
  uncheckedValue = "false",
  indeterminate,
  className,
  ...otherProps
}: BaseCheckboxProps) => (
  <label className={cn("flex items-center gap-2 text-sm font-normal", labelClassName)}>
    <Checkbox.Root
      {...otherProps}
      value={value}
      uncheckedValue={uncheckedValue}
      indeterminate={indeterminate}
      onCheckedChange={onCheckedChange && ((checked, details) => onCheckedChange(checked, details.event))}
      className={cn(
        "flex",
        "size-4",
        "shrink-0",
        "items-center",
        "justify-center",
        "transition-colors",
        "duration-150",
        "ease-[ease]",
        "focus-visible:outline-2",
        "focus-visible:outline-offset-2",
        className,
      )}
    >
      <Checkbox.Indicator
        keepMounted={keepIndicatorMounted}
        className="flex size-full items-center justify-center"
        render={renderIndicator}
      >
        {indeterminate ? (indeterminateIcon ?? icon) : icon}
      </Checkbox.Indicator>
    </Checkbox.Root>
    {label}
  </label>
);

export default BaseCheckbox;
