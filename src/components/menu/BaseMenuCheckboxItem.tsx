"use client";
import { Menu } from "@base-ui/react/menu";
import { cn } from "cn";
import {
  menuIndicatorClassNames,
  menuIndicatorItemClassNames,
  menuIndicatorLabelClassNames,
  menuItemClassNames,
} from "./menuItemStyles";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps, ReactNode } from "react";

export type MenuCheckboxItemState = {
  checked: boolean,
  disabled: boolean,
  /** Whether the item is highlighted by the pointer or the keyboard. */
  highlighted: boolean,
};

type BaseMenuCheckboxItemProps = Omit<ComponentProps<"div">, "defaultChecked"> & {
  render?: RenderProp<"div", MenuCheckboxItemState>,
  checked?: boolean,
  defaultChecked?: boolean,
  /** Called with the new state and the DOM event that changed it. */
  onCheckedChange?: (checked: boolean, event: Event) => void,
  /** Shown before the text when checked, e.g. a check mark. */
  indicator?: ReactNode,
  renderIndicator?: RenderProp<"span", MenuCheckboxItemState>,
  /** Keeps the indicator in the DOM when unchecked, e.g. to animate it out with CSS. */
  keepIndicatorMounted?: boolean,
  /** Ignores user interaction. */
  disabled?: boolean,
  /** The text used by keyboard text navigation. Defaults to the item's text. */
  label?: string,
  /**
   * Closes the menu when the item is clicked.
   * @default false
   */
  closeOnClick?: boolean,
  /** Set to `true` when `render` renders a `<button>`. */
  nativeButton?: boolean,
};

/**
 * An item that toggles a setting. Renders a `<div>` with `role="menuitemcheckbox"`,
 * `data-checked` / `data-unchecked`, `data-highlighted` and `data-disabled`.
 */
const BaseMenuCheckboxItem = ({
  indicator,
  renderIndicator,
  keepIndicatorMounted,
  onCheckedChange,
  className,
  children,
  ...otherProps
}: BaseMenuCheckboxItemProps) => (
  <Menu.CheckboxItem
    {...otherProps}
    onCheckedChange={onCheckedChange && ((checked, details) => onCheckedChange(checked, details.event))}
    className={cn(menuItemClassNames, menuIndicatorItemClassNames, className)}
  >
    <Menu.CheckboxItemIndicator
      keepMounted={keepIndicatorMounted}
      render={renderIndicator}
      className={cn(menuIndicatorClassNames)}
    >
      {indicator}
    </Menu.CheckboxItemIndicator>
    <span className={cn(menuIndicatorLabelClassNames)}>{children}</span>
  </Menu.CheckboxItem>
);

export default BaseMenuCheckboxItem;
