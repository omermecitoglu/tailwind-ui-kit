"use client";
import { Menu } from "@base-ui/react/menu";
import { cn } from "cn";
import { itemClasses } from "./itemClasses";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps, ReactNode } from "react";

export type MenuCheckboxItemState = {
  checked: boolean,
  disabled: boolean,
  /** Whether the item is highlighted with the keyboard or the pointer. */
  highlighted: boolean,
};

type BaseMenuCheckboxItemProps = Omit<ComponentProps<"div">, "defaultChecked"> & {
  render?: RenderProp<"div", MenuCheckboxItemState>,
  checked?: boolean,
  defaultChecked?: boolean,
  /** Called with the new state and the DOM event that changed it. */
  onCheckedChange?: (checked: boolean, event: Event | undefined) => void,
  /** Shown while checked, e.g. a check mark. The indicator is rendered when this or `renderIndicator` is given. */
  icon?: ReactNode,
  /** Style or replace the indicator (a `<span>` before the children). */
  renderIndicator?: RenderProp<"span", MenuCheckboxItemState>,
  /** Keeps the indicator in the DOM while unchecked, e.g. to keep its space or animate it out. */
  keepIndicatorMounted?: boolean,
  /** The text used for typeahead and filtering. Defaults to the item's text. */
  label?: string,
  /** Closes the menu when the item is clicked. @default false */
  closeOnClick?: boolean,
  disabled?: boolean,
  /** Set to `true` when `render` renders a `<button>`. */
  nativeButton?: boolean,
};

/**
 * An item that toggles a setting. Renders a `<div>` with `role="menuitemcheckbox"`,
 * `data-checked` / `data-unchecked`, `data-highlighted` and `data-disabled`.
 */
const BaseMenuCheckboxItem = ({
  onCheckedChange,
  icon,
  renderIndicator,
  keepIndicatorMounted,
  className,
  children,
  ...otherProps
}: BaseMenuCheckboxItemProps) => (
  <Menu.CheckboxItem
    {...otherProps}
    onCheckedChange={onCheckedChange && ((checked, details) => onCheckedChange(checked, details.event))}
    className={cn(itemClasses, className)}
  >
    {(typeof icon !== "undefined" || renderIndicator) && (
      <Menu.CheckboxItemIndicator render={renderIndicator} keepMounted={keepIndicatorMounted}>
        {icon}
      </Menu.CheckboxItemIndicator>
    )}
    {children}
  </Menu.CheckboxItem>
);

export default BaseMenuCheckboxItem;
