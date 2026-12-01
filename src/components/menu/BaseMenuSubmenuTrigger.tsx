"use client";
import { Menu } from "@base-ui/react/menu";
import { cn } from "cn";
import { itemClasses } from "./itemClasses";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

export type MenuSubmenuTriggerState = {
  disabled: boolean,
  /** Whether the item is highlighted with the keyboard or the pointer. */
  highlighted: boolean,
  /** Whether its submenu is open. */
  open: boolean,
};

type BaseMenuSubmenuTriggerProps = ComponentProps<"div"> & {
  render?: RenderProp<"div", MenuSubmenuTriggerState>,
  /** The text used for typeahead and filtering. Defaults to the item's text. */
  label?: string,
  /** Set to `false` to open the submenu only on click and with the keyboard. @default true */
  openOnHover?: boolean,
  /** With `openOnHover`, the wait before opening, in milliseconds. @default 100 */
  delay?: number,
  /** With `openOnHover`, the wait before closing, in milliseconds. @default 0 */
  closeDelay?: number,
  disabled?: boolean,
  /** Set to `true` when `render` renders a `<button>`. */
  nativeButton?: boolean,
};

/**
 * The item that opens a submenu: put it inside a `BaseMenu.Submenu`. Renders a `<div>` with `role="menuitem"`,
 * `data-popup-open` while its submenu is open, `data-highlighted` and `data-disabled`.
 */
const BaseMenuSubmenuTrigger = ({ className, ...otherProps }: BaseMenuSubmenuTriggerProps) => (
  <Menu.SubmenuTrigger {...otherProps} className={cn(itemClasses, className)} />
);

export default BaseMenuSubmenuTrigger;
