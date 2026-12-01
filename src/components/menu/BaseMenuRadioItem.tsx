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

export type MenuRadioItemState = {
  /** Whether the item is the selected one. */
  checked: boolean,
  disabled: boolean,
  /** Whether the item is highlighted by the pointer or the keyboard. */
  highlighted: boolean,
};

type BaseMenuRadioItemProps<Value = unknown> = ComponentProps<"div"> & {
  /** The value the `RadioGroup` gets when this item is selected. */
  value: Value,
  render?: RenderProp<"div", MenuRadioItemState>,
  /** Shown before the text when selected, e.g. a dot. */
  indicator?: ReactNode,
  renderIndicator?: RenderProp<"span", MenuRadioItemState>,
  /** Keeps the indicator in the DOM when not selected, e.g. to animate it out with CSS. */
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
 * An option in a `RadioGroup`. Renders a `<div>` with `role="menuitemradio"`,
 * `data-checked` / `data-unchecked`, `data-highlighted` and `data-disabled`.
 */
const BaseMenuRadioItem = <Value,>({
  indicator,
  renderIndicator,
  keepIndicatorMounted,
  className,
  children,
  ...otherProps
}: BaseMenuRadioItemProps<Value>) => (
  <Menu.RadioItem
    {...otherProps}
    className={cn(menuItemClassNames, menuIndicatorItemClassNames, className)}
  >
    <Menu.RadioItemIndicator
      keepMounted={keepIndicatorMounted}
      render={renderIndicator}
      className={cn(menuIndicatorClassNames)}
    >
      {indicator}
    </Menu.RadioItemIndicator>
    <span className={cn(menuIndicatorLabelClassNames)}>{children}</span>
  </Menu.RadioItem>
);

export default BaseMenuRadioItem;
