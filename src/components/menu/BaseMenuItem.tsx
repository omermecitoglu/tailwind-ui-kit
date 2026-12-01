"use client";
import { Menu } from "@base-ui/react/menu";
import { cn } from "cn";
import { menuItemClassNames } from "./menuItemStyles";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

export type MenuItemState = {
  disabled: boolean,
  /** Whether the item is highlighted by the pointer or the keyboard. */
  highlighted: boolean,
};

type BaseMenuItemProps = ComponentProps<"div"> & {
  render?: RenderProp<"div", MenuItemState>,
  /** Ignores user interaction. */
  disabled?: boolean,
  /** The text used by keyboard text navigation. Defaults to the item's text. */
  label?: string,
  /**
   * Closes the menu when the item is clicked.
   * @default true
   */
  closeOnClick?: boolean,
  /** Set to `true` when `render` renders a `<button>`. */
  nativeButton?: boolean,
};

/** An action in a menu. Renders a `<div>`, with `data-highlighted` and `data-disabled`. */
const BaseMenuItem = ({ className, ...otherProps }: BaseMenuItemProps) => (
  <Menu.Item {...otherProps} className={cn(menuItemClassNames, className)} />
);

export default BaseMenuItem;
