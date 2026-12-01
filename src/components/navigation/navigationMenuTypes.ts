export type NavigationMenuOrientation = "horizontal" | "vertical";

/** Where the newly opened content is, relative to the one open before it. Empty when no content was open. */
export type NavigationMenuActivationDirection = "left" | "right" | "up" | "down" | null;

/** Where an element is in its open or close transition. Empty when it isn't transitioning. */
export type NavigationMenuTransitionStatus = "starting" | "ending" | "idle" | undefined;

export type NavigationMenuSide = "top" | "bottom" | "left" | "right" | "inline-start" | "inline-end";

export type NavigationMenuAlign = "start" | "center" | "end";
