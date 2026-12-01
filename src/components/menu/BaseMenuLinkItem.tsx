"use client";
import { Menu } from "@base-ui/react/menu";
import { cn } from "cn";
import { menuItemClassNames } from "./menuItemStyles";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

export type MenuLinkItemState = {
  /** Whether the item is highlighted by the pointer or the keyboard. */
  highlighted: boolean,
};

type BaseMenuLinkItemProps = ComponentProps<"a"> & {
  /** Replaces the `<a>`, e.g. with your router's link component. */
  render?: RenderProp<"a", MenuLinkItemState>,
  /** The text used by keyboard text navigation. Defaults to the item's text. */
  label?: string,
  /**
   * Closes the menu when the link is clicked.
   * @default false
   */
  closeOnClick?: boolean,
};

/** A link in a menu. Renders an `<a>`, with `data-highlighted`. */
const BaseMenuLinkItem = ({ className, ...otherProps }: BaseMenuLinkItemProps) => (
  <Menu.LinkItem {...otherProps} className={cn(menuItemClassNames, className)} />
);

export default BaseMenuLinkItem;
