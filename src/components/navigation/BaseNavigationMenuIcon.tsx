"use client";
import { NavigationMenu } from "@base-ui/react/navigation-menu";
import { cn } from "cn";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

export type NavigationMenuIconState = {
  /** Whether the content of the icon's item is open. */
  open: boolean,
};

type BaseNavigationMenuIconProps = ComponentProps<"span"> & {
  render?: RenderProp<"span", NavigationMenuIconState>,
};

/**
 * Holds the trigger's icon (e.g. a chevron, given as `children`). Put it inside `Trigger`.
 * Renders an `aria-hidden` `<span>` with `data-popup-open` while the content is open, and a `transform` transition,
 * so `data-popup-open:rotate-180` turns it. Empty without `children`.
 */
const BaseNavigationMenuIcon = ({ className, children = null, ...otherProps }: BaseNavigationMenuIconProps) => (
  <NavigationMenu.Icon
    {...otherProps}
    className={cn("inline-flex", "transition-transform", "duration-200", "ease-out", "motion-reduce:transition-none", className)}
  >
    {children}
  </NavigationMenu.Icon>
);

export default BaseNavigationMenuIcon;
