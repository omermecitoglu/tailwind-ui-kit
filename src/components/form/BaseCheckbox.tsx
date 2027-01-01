"use client";
import { Checkbox } from "@base-ui/react/checkbox";
import { cn } from "cn";
import { type ComponentProps, type ReactNode, type Ref } from "react";
import colorTransition from "../../utils/colorTransition";
import { clickableCursor, clickableLabelCursor } from "./cursorStyles";
import type { RenderProp } from "../../utils/render";

export type CheckboxState = {
  checked: boolean,
  disabled: boolean,
  readOnly: boolean,
  required: boolean,
  indeterminate: boolean,
};

type CommonProps = Omit<ComponentProps<"span">, "onChange" | "defaultChecked" | "defaultValue"> & {
  render?: RenderProp<"span", CheckboxState>,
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
  /**
   * Makes this the "select all" checkbox of a `BaseCheckboxGroup` with `allValues`.
   * It checks or clears the whole group, is indeterminate when only some boxes are checked, and isn't submitted.
   */
  parent?: boolean,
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

type LabelledCheckboxProps = {
  /** Text next to the box. A `<label>` wraps both. */
  label: ReactNode,
  /** Classes for the `<label>` around the checkbox and its text. */
  labelClassName?: string,
};

/** No `<label>` is rendered: the box is named by an `aria-label`, or by an element elsewhere through `aria-labelledby`. */
type UnlabelledCheckboxProps = {
  label?: never,
  labelClassName?: never,
} & ({ "aria-label": string } | { "aria-labelledby": string });

export type BaseCheckboxProps = CommonProps & (LabelledCheckboxProps | UnlabelledCheckboxProps);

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
  parent,
  className,
  ...otherProps
}: BaseCheckboxProps) => {
  const box = (
    <Checkbox.Root
      {...otherProps}
      value={value}
      uncheckedValue={uncheckedValue}
      indeterminate={indeterminate}
      parent={parent}
      onCheckedChange={onCheckedChange && ((checked, details) => onCheckedChange(checked, details.event))}
      className={cn(
        "flex",
        "size-4",
        "shrink-0",
        "items-center",
        "justify-center",
        colorTransition,
        "duration-150",
        "ease-[ease]",
        clickableCursor,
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
        {parent ? (
          // The group decides when a parent is indeterminate, so pick the icon from the indicator's data attribute
          <>
            <span className="contents in-data-indeterminate:hidden">{icon}</span>
            <span className="hidden in-data-indeterminate:contents">{indeterminateIcon ?? icon}</span>
          </>
        ) : (indeterminate ? (indeterminateIcon ?? icon) : icon)}
      </Checkbox.Indicator>
    </Checkbox.Root>
  );
  if (label === undefined) return box;
  return (
    <label className={cn("flex items-center gap-2 text-sm font-normal", clickableLabelCursor, labelClassName)}>
      {box}
      {label}
    </label>
  );
};

export default BaseCheckbox;
