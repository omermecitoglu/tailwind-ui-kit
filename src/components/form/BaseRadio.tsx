"use client";
import { Field } from "@base-ui/react/field";
import { Radio } from "@base-ui/react/radio";
import { cn } from "cn";
import colorTransition from "../../utils/colorTransition";
import { clickableCursor, clickableLabelCursor } from "./cursorStyles";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps, ReactNode, Ref } from "react";

export type RadioState = {
  checked: boolean,
  disabled: boolean,
  readOnly: boolean,
  required: boolean,
};

type BaseRadioProps = Omit<ComponentProps<"span">, "onChange" | "defaultValue"> & {
  label: ReactNode,
  /** Submitted under the group's `name` when this radio is selected. */
  value: string,
  render?: RenderProp<"span", RadioState>,
  /** Classes for the `<label>` around the radio and its text. */
  labelClassName?: string,
  /** Shown inside the radio when selected, e.g. a dot. */
  icon?: ReactNode,
  renderIndicator?: RenderProp<"span", RadioState>,
  /** Keep the indicator in the DOM when not selected, e.g. to animate it out with CSS. */
  keepIndicatorMounted?: boolean,
  disabled?: boolean,
  readOnly?: boolean,
  required?: boolean,
  /** A ref to the hidden `<input>` of this radio. */
  inputRef?: Ref<HTMLInputElement>,
  /** Set to `true` when `render` renders a `<button>`. */
  nativeButton?: boolean,
};

const BaseRadio = ({
  label,
  labelClassName,
  icon,
  renderIndicator,
  keepIndicatorMounted,
  className,
  ...otherProps
}: BaseRadioProps) => (
  // Field.Item gives each radio its own label, also when the group is inside a `BaseFormField`
  <Field.Item
    disabled={otherProps.disabled}
    // eslint-disable-next-line jsx-a11y/label-has-associated-control -- the label gets its text from the children below
    render={<label />}
    className={cn("flex items-center gap-2 text-sm font-normal", clickableLabelCursor, labelClassName)}
  >
    <Radio.Root
      {...otherProps}
      className={cn(
        "flex",
        "size-4",
        "shrink-0",
        "items-center",
        "justify-center",
        "rounded-full",
        colorTransition,
        "duration-150",
        "ease-[ease]",
        clickableCursor,
        "focus-visible:outline-2",
        "focus-visible:outline-offset-2",
        className,
      )}
    >
      <Radio.Indicator
        keepMounted={keepIndicatorMounted}
        className="flex size-full items-center justify-center"
        render={renderIndicator}
      >
        {icon}
      </Radio.Indicator>
    </Radio.Root>
    {label}
  </Field.Item>
);

export default BaseRadio;
