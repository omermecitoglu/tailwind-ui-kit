"use client";
import { Tabs } from "@base-ui/react/tabs";
import { cn } from "cn";
import type { TabsOrientation, TabsState } from "./tabsTypes";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

type BaseTabsProps<Value = unknown> = Omit<ComponentProps<"div">, "defaultValue"> & {
  render?: RenderProp<"div", TabsState>,
  /** The value of the active tab (controlled). `null` activates none. */
  value?: Value | null,
  /** The value of the tab active at first. `null` activates none. Defaults to the first enabled tab. */
  defaultValue?: Value | null,
  /**
   * Called with the value of the newly active tab and the DOM event that activated it.
   * Uncontrolled tabs also call it when they pick a tab themselves (at first, or when the active tab is disabled or removed),
   * with no event and possibly `null` when no enabled tab is left.
   */
  onValueChange?: (value: Value | null, event: Event | undefined) => void,
  /** The direction of the tab list, and of the arrow keys that move between tabs. @default "horizontal" */
  orientation?: TabsOrientation,
};

/** Groups the tab list and its panels. Renders a `<div>`, a flex row while vertical. */
const BaseTabsRoot = <Value,>({ onValueChange, className, ...otherProps }: BaseTabsProps<Value>) => (
  <Tabs.Root
    {...otherProps}
    className={cn("data-[orientation=vertical]:flex", className)}
    onValueChange={onValueChange && ((value: Value | null, details) => {
      // Automatic changes come with a placeholder event, not one from the user
      onValueChange(value, details.reason === "none" ? details.event : undefined);
    })}
  />
);

export default BaseTabsRoot;
