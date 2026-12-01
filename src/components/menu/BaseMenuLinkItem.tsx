"use client";
import { Menu } from "@base-ui/react/menu";
import { cn } from "cn";
import { itemClasses } from "./itemClasses";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

export type MenuLinkItemState = {
  /** Whether the link is highlighted with the keyboard or the pointer. */
  highlighted: boolean,
};

type BaseMenuLinkItemProps = ComponentProps<"a"> & {
  /** Renders your router's link instead of an `<a>`, e.g. `render={<Link href="/settings" />}`. */
  render?: RenderProp<"a", MenuLinkItemState>,
  /** The text used for typeahead and filtering. Defaults to the link's text. */
  label?: string,
  /** Closes the menu when the link is clicked. @default false */
  closeOnClick?: boolean,
};

/** A link in the menu. Renders an `<a>` with `role="menuitem"` and `data-highlighted`. */
const BaseMenuLinkItem = ({ className, ...otherProps }: BaseMenuLinkItemProps) => (
  <Menu.LinkItem {...otherProps} className={cn(itemClasses, className)} />
);

export default BaseMenuLinkItem;
