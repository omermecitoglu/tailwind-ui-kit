"use client";
import { Menu } from "@base-ui/react/menu";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

export type MenuRadioGroupState = {
  disabled: boolean,
};

type BaseMenuRadioGroupProps<Value = unknown> = Omit<ComponentProps<"div">, "defaultValue"> & {
  render?: RenderProp<"div", MenuRadioGroupState>,
  /** The value of the selected item (controlled). */
  value?: Value,
  /** The value of the item selected at first. */
  defaultValue?: Value,
  /** Called with the selected item's value and the DOM event that selected it. */
  onValueChange?: (value: Value, event: Event) => void,
  /** Ignores user interaction on every item. */
  disabled?: boolean,
};

/** Groups `RadioItem`s, of which one is selected. Renders a `<div>` with `role="group"`. */
const BaseMenuRadioGroup = <Value,>({ onValueChange, ...otherProps }: BaseMenuRadioGroupProps<Value>) => (
  <Menu.RadioGroup
    {...otherProps}
    onValueChange={onValueChange && ((value: Value, details) => onValueChange(value, details.event))}
  />
);

export default BaseMenuRadioGroup;
