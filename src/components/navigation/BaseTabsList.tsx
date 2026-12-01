"use client";
import { Tabs } from "@base-ui/react/tabs";
import { cn } from "cn";
import type { TabsState } from "./tabsTypes";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

type BaseTabsListProps = ComponentProps<"div"> & {
  render?: RenderProp<"div", TabsState>,
  /**
   * Activates a tab as soon as the arrow keys move focus to it. Otherwise <kbd>Enter</kbd> or <kbd>Space</kbd> activates it.
   * @default false
   */
  activateOnFocus?: boolean,
  /** Moves focus from the last tab back to the first with the arrow keys (and the other way). @default true */
  loopFocus?: boolean,
};

/**
 * Groups the tabs and positions the indicator. Renders a `<div>` with `role="tablist"`:
 * a flex row (a column while vertical) that is `relative`, with its own stacking context.
 */
const BaseTabsList = ({ className, ...otherProps }: BaseTabsListProps) => (
  <Tabs.List
    {...otherProps}
    className={cn(
      "relative",
      "isolate",
      "flex",
      "data-[orientation=vertical]:flex-col",
      className,
    )}
  />
);

export default BaseTabsList;
