"use client";
import { Menu } from "@base-ui/react/menu";
import { cn } from "cn";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

type BaseMenuListProps = ComponentProps<"div"> & {
  render?: RenderProp<"div">,
};

/**
 * Holds the items when the popup has other content too, like the search box of a `filterable` menu.
 * Scrolls when the popup runs out of space. Renders a `<div>`.
 */
const BaseMenuList = ({ className, ...otherProps }: BaseMenuListProps) => (
  <Menu.List {...otherProps} className={cn("min-h-0 flex-1 overflow-y-auto overscroll-contain", className)} />
);

export default BaseMenuList;
