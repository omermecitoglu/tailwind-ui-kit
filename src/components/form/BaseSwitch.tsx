"use client";
import { Switch } from "@base-ui/react/switch";
import { cn } from "cn";
import { type ComponentProps, type ReactNode, type Ref } from "react";
import colorTransition from "../../utils/colorTransition";
import { clickableCursor, clickableLabelCursor } from "./cursorStyles";
import type { RenderProp } from "../../utils/render";

export type SwitchSize = "lg" | "md" | "sm" | "xs";

export type SwitchState = {
  checked: boolean,
  disabled: boolean,
  readOnly: boolean,
  required: boolean,
};

type BaseSwitchProps = Omit<ComponentProps<"span">, "onChange" | "defaultChecked" | "defaultValue"> & {
  label: ReactNode,
  /** Track and thumb size. */
  size?: SwitchSize,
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
  size = "md",
  renderThumb,
  onCheckedChange,
  value = "true",
  uncheckedValue = "false",
  className,
  ...otherProps
}: BaseSwitchProps) => (
  <label className={cn("flex items-center gap-2 text-sm font-normal", clickableLabelCursor, labelClassName)}>
    <Switch.Root
      {...otherProps}
      value={value}
      uncheckedValue={uncheckedValue}
      onCheckedChange={onCheckedChange && ((checked, details) => onCheckedChange(checked, details.event))}
      className={cn(
        "@container",
        "flex",
        "items-center",
        "shrink-0",
        {
          "h-6 w-11": size === "lg",
          "h-5 w-9": size === "md",
          "h-4 w-7": size === "sm",
          "h-3.5 w-6": size === "xs",
        },
        "p-0.5",
        colorTransition,
        "duration-150",
        "ease-[ease]",
        clickableCursor,
        "focus-visible:outline-2",
        "focus-visible:outline-offset-2",
        className,
      )}
    >
      <Switch.Thumb
        className={cn(
          {
            "size-4.5": size === "lg",
            "size-3.5": size === "md",
            "size-3": size === "sm",
            "size-2.5": size === "xs",
          },
          "transition-[translate,background-color]",
          "duration-150",
          "ease-[ease]",
          "motion-reduce:transition-none",
          // The track's inner width (its container) minus the thumb's own width
          "data-checked:translate-x-[calc(100cqw-100%)]",
          "rtl:data-checked:-translate-x-[calc(100cqw-100%)]",
        )}
        render={renderThumb}
      />
    </Switch.Root>
    {label}
  </label>
);

export default BaseSwitch;
