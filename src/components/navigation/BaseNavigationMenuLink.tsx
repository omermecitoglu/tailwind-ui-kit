"use client";
import { NavigationMenu } from "@base-ui/react/navigation-menu";
import { cn } from "cn";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

export type NavigationMenuLinkState = {
  /** Whether the link points to the current page. */
  active: boolean,
};

type BaseNavigationMenuLinkProps = ComponentProps<"a"> & {
  /** Replaces the `<a>`, e.g. with your router's link component. */
  render?: RenderProp<"a", NavigationMenuLinkState>,
  /** Marks the link as the current page: sets `aria-current="page"` and `data-active`. */
  active?: boolean,
  /**
   * Closes the menu when the link is clicked.
   * @default false
   */
  closeOnClick?: boolean,
};

/**
 * A link, in the list (inside an `Item`) or in a content. Renders an `<a>` with a focus outline,
 * and `data-active` for the current page.
 */
const BaseNavigationMenuLink = ({ className, ...otherProps }: BaseNavigationMenuLinkProps) => (
  <NavigationMenu.Link
    {...otherProps}
    className={cn("focus-visible:outline-2", "focus-visible:outline-offset-2", className)}
  />
);

export default BaseNavigationMenuLink;
