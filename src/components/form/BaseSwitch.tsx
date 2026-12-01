"use client";
import { Switch } from "@base-ui/react/switch";
import { cn } from "cn";
import { type ComponentProps, type ReactNode, type Ref } from "react";
import type { RenderProp } from "../../utils/render";

export type SwitchState = {
  checked: boolean,
  disabled: boolean,
  readOnly: boolean,
  required: boolean,
};

type BaseSwitchProps = Omit<ComponentProps<"span">, "onChange" | "defaultChecked" | "defaultValue"> & {
  label: ReactNode,
  render?: RenderProp<"span", SwitchState>,
  /** Classes for the `<label>` around the switch and its text. */
  labelClassName?: string,
  renderThumb?: RenderProp<"span", SwitchState>,
  name?: string,
  /** Submitted when checked. */
  value?: string,
  /** Submitted when unchecked. */
  uncheckedValue?: string,
  checked?: boolean,
  defaultChecked?: boolean,
  /** Called with the new state and the DOM event that changed it. */
  onCheckedChange?: (checked: boolean, event: Event) => void,
  disabled?: boolean,
  readOnly?: boolean,
  required?: boolean,
  /** The `id` of a `<form>` to submit with, when the switch isn't inside it. */
  form?: string,
  /** A ref to the hidden `<input>` that holds the value. */
  inputRef?: Ref<HTMLInputElement>,
  /** Set to `true` when `render` renders a `<button>`. */
  nativeButton?: boolean,
};

const BaseSwitch = ({
  label,
  labelClassName,
  renderThumb,
  onCheckedChange,
  value = "true",
  uncheckedValue = "false",
  className,
  ...otherProps
}: BaseSwitchProps) => (
  <label className={cn("flex items-center gap-2 text-sm font-normal", labelClassName)}>
    <Switch.Root
      {...otherProps}
      value={value}
      uncheckedValue={uncheckedValue}
      onCheckedChange={onCheckedChange && ((checked, details) => onCheckedChange(checked, details.event))}
      className={cn(
        "flex",
        "h-5",
        "w-9",
        "shrink-0",
        "p-0.5",
        "transition-colors",
        "duration-150",
        "ease-[ease]",
        "focus-visible:outline-2",
        "focus-visible:outline-offset-2",
        className,
      )}
    >
      <Switch.Thumb
        className={cn(
          "size-3.5",
          "transition-[translate,background-color]",
          "duration-150",
          "ease-[ease]",
          "data-checked:translate-x-4",
        )}
        render={renderThumb}
      />
    </Switch.Root>
    {label}
  </label>
);

export default BaseSwitch;
