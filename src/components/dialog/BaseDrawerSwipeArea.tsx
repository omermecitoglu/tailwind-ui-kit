"use client";
import { Drawer } from "@base-ui/react/drawer";
import { cn } from "cn";
import { type ComponentProps, useContext } from "react";
import { type DrawerSwipeDirection, DrawerSwipeDirectionContext } from "./drawerContext";
import type { RenderProp } from "../../utils/render";

export type DrawerSwipeAreaState = {
  /** Whether the drawer is open. */
  open: boolean,
  /** Whether the swipe area is being swiped. */
  swiping: boolean,
  /** The swipe direction that opens the drawer. */
  swipeDirection: DrawerSwipeDirection,
  disabled: boolean,
};

type BaseDrawerSwipeAreaProps = ComponentProps<"div"> & {
  render?: RenderProp<"div", DrawerSwipeAreaState>,
  disabled?: boolean,
  /** The swipe direction that opens the drawer. Defaults to the opposite of `BaseDrawer`'s `swipeDirection`. */
  swipeDirection?: DrawerSwipeDirection,
};

const opposites = {
  up: "down",
  down: "up",
  left: "right",
  right: "left",
} as const;

// The area sits on the edge the drawer comes from, which is the opposite of the swipe that opens it
const edges = {
  up: ["inset-x-0", "bottom-0", "h-10"],
  down: ["inset-x-0", "top-0", "h-10"],
  left: ["inset-y-0", "right-0", "w-10"],
  right: ["inset-y-0", "left-0", "w-10"],
};

/**
 * An invisible strip along the drawer's edge of the screen. Swiping from it opens the drawer.
 * Renders a `<div>`, with `data-open` / `data-closed`, `data-swiping`, `data-swipe-direction` and `data-disabled`.
 */
const BaseDrawerSwipeArea = ({ swipeDirection, className, ...otherProps }: BaseDrawerSwipeAreaProps) => {
  const drawerDirection = useContext(DrawerSwipeDirectionContext);
  const openDirection = swipeDirection ?? opposites[drawerDirection];
  return (
    <Drawer.SwipeArea
      {...otherProps}
      swipeDirection={swipeDirection}
      className={cn("fixed", edges[openDirection], className)}
    />
  );
};

export default BaseDrawerSwipeArea;
