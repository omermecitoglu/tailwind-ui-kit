"use client";
import { Menu } from "@base-ui/react/menu";
import { cn } from "cn";
import { menuItemClassNames } from "./menuItemStyles";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps, ReactNode } from "react";

export type MenuSubmenuTriggerState = {
  disabled: boolean,
  /** Whether the item is highlighted by the pointer or the keyboard. */
  highlighted: boolean,
  /** Whether its submenu is open. */
  open: boolean,
};

type BaseMenuSubmenuTriggerProps = ComponentProps<"div"> & {
  render?: RenderProp<"div", MenuSubmenuTriggerState>,
  /** Shown at the end of the item, e.g. a chevron. */
  icon?: ReactNode,
  /** Classes for the `<span>` around the icon. */
  iconClassName?: string,
  /** Ignores user interaction. */
  disabled?: boolean,
  /** The text used by keyboard text navigation. Defaults to the item's text. */
  label?: string,
  /**
   * Opens the submenu when the pointer rests on the item.
   * @default true
   */
  openOnHover?: boolean,
  /**
   * How long the pointer rests on the item before the submenu opens, in milliseconds.
   * @default 100
   */
  delay?: number,
  /**
   * How long the submenu stays open after the pointer leaves, in milliseconds.
   * @default 0
   */
  closeDelay?: number,
  /** Set to `true` when `render` renders a `<button>`. */
  nativeButton?: boolean,
};

/**
 * The item that opens a submenu. Put it inside a `Submenu`.
 * Renders a `<div>` with `data-popup-open` while the submenu is open, `data-highlighted` and `data-disabled`.
 */
const BaseMenuSubmenuTrigger = ({ icon, iconClassName, className, children, ...otherProps }: BaseMenuSubmenuTriggerProps) => (
  <Menu.SubmenuTrigger {...otherProps} className={cn(menuItemClassNames, className)}>
    {children}
    {icon && (
      <span aria-hidden="true" className={cn("ml-auto", "flex", "shrink-0", iconClassName)}>
        {icon}
      </span>
    )}
  </Menu.SubmenuTrigger>
);

export default BaseMenuSubmenuTrigger;
