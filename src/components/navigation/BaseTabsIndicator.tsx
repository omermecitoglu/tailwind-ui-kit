"use client";
import { Tabs } from "@base-ui/react/tabs";
import { cn } from "cn";
import type { TabsState } from "./tabsTypes";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

export type TabsIndicatorState = TabsState & {
  /** The active tab's offsets inside the list, in pixels. `null` while no tab is active. */
  activeTabPosition: { left: number, right: number, top: number, bottom: number } | null,
  /** The active tab's size, in pixels. `null` while no tab is active. */
  activeTabSize: { width: number, height: number } | null,
};

type BaseTabsIndicatorProps = ComponentProps<"span"> & {
  render?: RenderProp<"span", TabsIndicatorState>,
  /** Renders the indicator before React hydrates, so it shows sooner after server rendering. @default false */
  renderBeforeHydration?: boolean,
};

/**
 * Follows the active tab. Put it inside `BaseTabs.List`. Renders a `<span>`.
 * It covers the active tab and sits behind the tabs, with a transition. Turn it into an underline with
 * e.g. `top-auto bottom-0 h-0.5`. The active tab's box is also in `--active-tab-left`, `-right`, `-top`,
 * `-bottom`, `-width` and `-height`.
 */
const BaseTabsIndicator = ({ className, ...otherProps }: BaseTabsIndicatorProps) => (
  <Tabs.Indicator
    {...otherProps}
    className={cn(
      "absolute",
      "-z-10",
      "top-(--active-tab-top)",
      "left-(--active-tab-left)",
      "h-(--active-tab-height)",
      "w-(--active-tab-width)",
      "transition-all",
      "duration-200",
      "ease-in-out",
      "motion-reduce:transition-none",
      className,
    )}
  />
);

export default BaseTabsIndicator;
