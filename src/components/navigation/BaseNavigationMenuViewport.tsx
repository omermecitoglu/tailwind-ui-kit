"use client";
import { NavigationMenu } from "@base-ui/react/navigation-menu";
import { cn } from "cn";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

type BaseNavigationMenuViewportProps = ComponentProps<"div"> & {
  render?: RenderProp<"div">,
};

/**
 * Where the open item's content is shown. Put it inside `Popup`, or directly inside a nested menu to show its
 * content inline. Renders a `relative` `<div>` that fills its parent and clips the sliding contents.
 */
const BaseNavigationMenuViewport = ({ className, ...otherProps }: BaseNavigationMenuViewportProps) => (
  <NavigationMenu.Viewport {...otherProps} className={cn("relative", "size-full", "overflow-hidden", className)} />
);

export default BaseNavigationMenuViewport;
