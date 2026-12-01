export type TabsOrientation = "horizontal" | "vertical";

/** Where the newly active tab is, relative to the one active before it. */
export type TabsActivationDirection = "left" | "right" | "up" | "down" | "none";

export type TabsState = {
  orientation: TabsOrientation,
  /** Where the active tab moved, also set as `data-activation-direction`. */
  tabActivationDirection: TabsActivationDirection,
};
