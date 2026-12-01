"use client";
import { Menu } from "@base-ui/react/menu";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

export type MenuRadioGroupState = {
  disabled: boolean,
};

type BaseMenuRadioGroupProps<Value> = Omit<ComponentProps<"div">, "defaultValue"> & {
  render?: RenderProp<"div", MenuRadioGroupState>,
  /** The `value` of the selected `RadioItem`, controlled. */
  value?: Value,
  /** The `value` of the initially selected `RadioItem`, uncontrolled. */
  defaultValue?: Value,
  /** Called with the new value and the DOM event that changed it. */
  onValueChange?: (value: Value, event: Event | undefined) => void,
  disabled?: boolean,
};

/** Groups `RadioItem`s, of which one can be selected. Renders a `<div>` with `role="group"`. */
const BaseMenuRadioGroup = <Value,>({ onValueChange, ...otherProps }: BaseMenuRadioGroupProps<Value>) => (
  <Menu.RadioGroup
    {...otherProps}
    onValueChange={onValueChange && ((value: Value, details) => onValueChange(value, details.event))}
  />
);

export default BaseMenuRadioGroup;
