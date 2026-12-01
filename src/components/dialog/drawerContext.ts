import { createContext } from "react";

/** The edge a drawer is swiped toward to dismiss it, which is also the edge it sits on. */
export type DrawerSwipeDirection = "up" | "down" | "left" | "right";

/**
 * A height the drawer can rest at: a fraction of the viewport height (`0` to `1`), pixels (a number above `1`),
 * or a `px` / `rem` string (`"148px"`, `"30rem"`).
 */
export type DrawerSnapPoint = number | string;

/** The `swipeDirection` of the nearest `BaseDrawer`, so its parts pick their edge. Internal: not exported to apps. */
export const DrawerSwipeDirectionContext = createContext<DrawerSwipeDirection>("down");
