"use client";
import { Menu } from "@base-ui/react/menu";
import { cn } from "cn";
import { itemClasses } from "./itemClasses";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

export type MenuItemState = {
  disabled: boolean,
  /** Whether the item is highlighted with the keyboard or the pointer. */
  highlighted: boolean,
};

type BaseMenuItemProps = ComponentProps<"div"> & {
  render?: RenderProp<"div", MenuItemState>,
  /** The text used for typeahead and filtering. Defaults to the item's text. */
  label?: string,
  /** Closes the menu when the item is clicked. @default true */
  closeOnClick?: boolean,
  disabled?: boolean,
  /** Set to `true` when `render` renders a `<button>`. */
  nativeButton?: boolean,
};

/** An action in the menu. Renders a `<div>` with `role="menuitem"`, `data-highlighted` and `data-disabled`. */
const BaseMenuItem = ({ className, ...otherProps }: BaseMenuItemProps) => (
  <Menu.Item {...otherProps} className={cn(itemClasses, className)} />
);

export default BaseMenuItem;
