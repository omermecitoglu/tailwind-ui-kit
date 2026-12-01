"use client";
import { NavigationMenu } from "@base-ui/react/navigation-menu";
import type { NavigationMenuAlign, NavigationMenuSide } from "./navigationMenuTypes";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

export type NavigationMenuArrowState = {
  open: boolean,
  side: NavigationMenuSide,
  align: NavigationMenuAlign,
  /** Whether the arrow can't point at the center of the trigger. */
  uncentered: boolean,
};

type BaseNavigationMenuArrowProps = ComponentProps<"div"> & {
  render?: RenderProp<"div", NavigationMenuArrowState>,
};

/**
 * An arrow that points at the open item's trigger. Put it inside `Popup`.
 * Renders a `<div>` with `data-side`, `data-align` and `data-uncentered`. Size and draw it with `className` or `children`.
 */
const BaseNavigationMenuArrow = (props: BaseNavigationMenuArrowProps) => <NavigationMenu.Arrow {...props} />;

export default BaseNavigationMenuArrow;
