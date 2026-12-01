"use client";
import { NavigationMenu } from "@base-ui/react/navigation-menu";
import { cn } from "cn";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

export type NavigationMenuListState = {
  /** Whether an item's content is open. */
  open: boolean,
};

type BaseNavigationMenuListProps = ComponentProps<"ul"> & {
  render?: RenderProp<"ul", NavigationMenuListState>,
};

/** Groups the items. Renders a `<ul>`, a flex row (add `flex-col` for a vertical menu). */
const BaseNavigationMenuList = ({ className, ...otherProps }: BaseNavigationMenuListProps) => (
  <NavigationMenu.List {...otherProps} className={cn("flex", className)} />
);

export default BaseNavigationMenuList;
