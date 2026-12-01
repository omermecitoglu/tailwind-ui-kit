"use client";
import { NumberField } from "@base-ui/react/number-field";
import { cn } from "cn";
import { type ComponentProps, type ReactNode, type Ref, useId } from "react";
import { type RenderProp, useRender } from "../../utils/render";
import BaseNumberFieldDecrement from "./BaseNumberFieldDecrement";
import BaseNumberFieldGroup from "./BaseNumberFieldGroup";
import BaseNumberFieldIncrement from "./BaseNumberFieldIncrement";
import BaseNumberFieldInput from "./BaseNumberFieldInput";
import BaseNumberFieldScrubArea from "./BaseNumberFieldScrubArea";
import BaseNumberFieldScrubAreaCursor from "./BaseNumberFieldScrubAreaCursor";
import type { InputSize } from "./inputSizes";

/** The state every number field part gets in its render function. */
export type NumberFieldState = {
  /** The number, `null` while the input is empty. */
  value: number | null,
  /** The formatted text shown in the input. */
  inputValue: string,
  required: boolean,
  disabled: boolean,
  readOnly: boolean,
  /** The value is being scrubbed through a scrub area. */
  scrubbing: boolean,
  /** The input has lost focus at least once (inside a `BaseFormField`). */
  touched: boolean,
  /** The value differs from the initial one (inside a `BaseFormField`). */
  dirty: boolean,
  /** `null` until the field is validated (inside a `BaseFormField`). */
  valid: boolean | null,
  /** The input has a value (inside a `BaseFormField`). */
  filled: boolean,
  /** The input has focus (inside a `BaseFormField`). */
  focused: boolean,
};

type BaseNumberFieldProps = Omit<ComponentProps<"div">, "children" | "defaultValue" | "onChange" | "id"> & {
  render?: RenderProp<"div", NumberFieldState>,
  /** The input's `id`. Generated when a `label` needs it. */
  id?: string,
  /** The value, controlled. `null` empties the input. */
  value?: number | null,
  /** The initial value, uncontrolled. */
  defaultValue?: number,
  /** Called with the new value (`null` when the input is emptied) and the DOM event that changed it. */
  onValueChange?: (value: number | null, event: Event) => void,
  /**
   * Called with the final value: on blur after typing, on pointer release after scrubbing or pressing a button,
   * and right away for keyboard and wheel changes.
   */
  onValueCommitted?: (value: number | null, event: Event) => void,
  min?: number,
  max?: number,
  /** The step of the buttons, the arrow keys and scrubbing. `"any"` turns off step validation and steps by 1. @default 1 */
  step?: number | "any",
  /** The step while Alt is held. @default 0.1 */
  smallStep?: number,
  /** The step while Shift is held, and of Page Up / Page Down. @default 10 */
  largeStep?: number,
  /** Snaps the value to a multiple of the step when stepping. @default false */
  snapOnStep?: boolean,
  /** Lets typed values go past `min` / `max` (stepping still clamps), so the browser flags them on submit. @default false */
  allowOutOfRange?: boolean,
  /** Changes the value with the mouse wheel while the input is focused and hovered. @default false */
  allowWheelScrub?: boolean,
  /** How the value is formatted in the input. */
  format?: Intl.NumberFormatOptions,
  /** The locale used to format and parse the value. Defaults to the user's runtime locale. */
  locale?: Intl.LocalesArgument,
  required?: boolean,
  disabled?: boolean,
  readOnly?: boolean,
  /** Submitted name. Inside a `BaseFormField`, the field's name is used. */
  name?: string,
  /** The `id` of a `<form>` to submit with, when the field isn't inside it. */
  form?: string,
  /** A ref to the hidden `<input type="number">` that submits the value. */
  inputRef?: Ref<HTMLInputElement>,
  /** The same sizes as `BaseInput`. The buttons are squares as tall as the input. */
  size?: InputSize,
  /** A visible `<label>` above the input. Not needed inside a `BaseFormField`, whose `label` names the input. */
  label?: ReactNode,
  /** Classes for the `<label>`. */
  labelClassName?: string,
  renderLabel?: RenderProp<"label">,
  /** Wraps the label in a scrub area: dragging it changes the value. */
  scrubbable?: boolean,
  /** Classes for the scrub area `<span>` around the label. */
  scrubAreaClassName?: string,
  renderScrubArea?: RenderProp<"span", NumberFieldState>,
  /** The pointer movement that scrubs. @default "horizontal" */
  scrubDirection?: "horizontal" | "vertical",
  /** How many pixels the pointer moves per step while scrubbing. @default 2 */
  pixelSensitivity?: number,
  /** How far the pointer may move from the scrub area's center before it wraps around. */
  teleportDistance?: number,
  /** Shown instead of the system cursor while scrubbing with a mouse. Nothing is shown when missing. */
  scrubCursor?: ReactNode,
  /** Classes for the scrub cursor `<span>`. */
  scrubCursorClassName?: string,
  renderScrubCursor?: RenderProp<"span", NumberFieldState>,
  /** Classes for the group `<div>` around the buttons and the input. */
  groupClassName?: string,
  renderGroup?: RenderProp<"div", NumberFieldState>,
  /** Classes for the `<input>`. */
  inputClassName?: string,
  renderInput?: RenderProp<"input", NumberFieldState>,
  /** The input's placeholder. `aria-label` and `aria-labelledby` go to the input too: they name it when no label does. */
  placeholder?: string,
  /** The decrement button's content, e.g. a minus icon. */
  decrementIcon?: ReactNode,
  /** Classes for the decrement `<button>`. */
  decrementClassName?: string,
  renderDecrement?: RenderProp<"button", NumberFieldState>,
  /** The increment button's content, e.g. a plus icon. */
  incrementIcon?: ReactNode,
  /** Classes for the increment `<button>`. */
  incrementClassName?: string,
  renderIncrement?: RenderProp<"button", NumberFieldState>,
  /** Hides the increment and decrement buttons. */
  hideButtons?: boolean,
  /**
   * Lays out the parts yourself
   * (`BaseNumberField.Group`, `.Input`, `.Increment`, `.Decrement`, `.ScrubArea`, `.ScrubAreaCursor`).
   * When given, the built-in label, buttons and input aren't rendered.
   */
  children?: ReactNode,
};

type NumberFieldLabelProps = ComponentProps<"label"> & { render?: RenderProp<"label"> };

const NumberFieldLabel = ({ render, ...props }: NumberFieldLabelProps) => useRender({
  defaultTagName: "label",
  render,
  props,
});

/**
 * An input for a number, with increment and decrement buttons.
 * Renders a `<div>`: the label on top (optionally a scrub area),
 * then the decrement button, the input and the increment button in a row.
 */
const BaseNumberField = ({
  id,
  onValueChange,
  onValueCommitted,
  size = "md",
  label,
  labelClassName,
  renderLabel,
  scrubbable = false,
  scrubAreaClassName,
  renderScrubArea,
  scrubDirection,
  pixelSensitivity,
  teleportDistance,
  scrubCursor,
  scrubCursorClassName,
  renderScrubCursor,
  groupClassName,
  renderGroup,
  inputClassName,
  renderInput,
  placeholder,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  decrementIcon,
  decrementClassName,
  renderDecrement,
  incrementIcon,
  incrementClassName,
  renderIncrement,
  hideButtons = false,
  className,
  children,
  ...otherProps
}: BaseNumberFieldProps) => {
  const generatedId = useId();
  const hasLabel = typeof label !== "undefined";
  const inputId = id ?? (hasLabel && !children ? generatedId : undefined);
  const labelElement = hasLabel && (
    <NumberFieldLabel htmlFor={inputId} render={renderLabel} className={labelClassName}>
      {label}
    </NumberFieldLabel>
  );
  return (
    <NumberField.Root
      {...otherProps}
      id={inputId}
      onValueChange={onValueChange && ((value, details) => onValueChange(value, details.event))}
      onValueCommitted={onValueCommitted && ((value, details) => onValueCommitted(value, details.event))}
      className={cn("flex", "flex-col", "items-start", "gap-1", className)}
    >
      {children ?? (
        <>
          {labelElement && (scrubbable
            ? (
              <BaseNumberFieldScrubArea
                direction={scrubDirection}
                pixelSensitivity={pixelSensitivity}
                teleportDistance={teleportDistance}
                render={renderScrubArea}
                className={scrubAreaClassName}
              >
                {labelElement}
                {typeof scrubCursor !== "undefined" && (
                  <BaseNumberFieldScrubAreaCursor render={renderScrubCursor} className={scrubCursorClassName}>
                    {scrubCursor}
                  </BaseNumberFieldScrubAreaCursor>
                )}
              </BaseNumberFieldScrubArea>
            )
            : labelElement)}
          <BaseNumberFieldGroup render={renderGroup} className={groupClassName}>
            {!hideButtons && (
              <BaseNumberFieldDecrement size={size} render={renderDecrement} className={decrementClassName}>
                {decrementIcon}
              </BaseNumberFieldDecrement>
            )}
            <BaseNumberFieldInput
              size={size}
              placeholder={placeholder}
              aria-label={ariaLabel}
              aria-labelledby={ariaLabelledBy}
              render={renderInput}
              className={inputClassName}
            />
            {!hideButtons && (
              <BaseNumberFieldIncrement size={size} render={renderIncrement} className={incrementClassName}>
                {incrementIcon}
              </BaseNumberFieldIncrement>
            )}
          </BaseNumberFieldGroup>
        </>
      )}
    </NumberField.Root>
  );
};

export default Object.assign(BaseNumberField, {
  Group: BaseNumberFieldGroup,
  Input: BaseNumberFieldInput,
  Increment: BaseNumberFieldIncrement,
  Decrement: BaseNumberFieldDecrement,
  ScrubArea: BaseNumberFieldScrubArea,
  ScrubAreaCursor: BaseNumberFieldScrubAreaCursor,
});
