"use client";
import { Tabs } from "@base-ui/react/tabs";
import { cn } from "cn";
import type { TabsState } from "./tabsTypes";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

export type TabsPanelState = TabsState & {
  /** Whether the panel's tab is inactive. */
  hidden: boolean,
  /** `"starting"` while showing, `"ending"` while hiding. */
  transitionStatus: "starting" | "ending" | "idle" | undefined,
};

type BaseTabsPanelProps = Omit<ComponentProps<"div">, "value"> & {
  render?: RenderProp<"div", TabsPanelState>,
  /** Shows the panel while the tab with the same `value` is active. */
  value: unknown,
  /** Keeps the panel in the DOM (hidden) while its tab is inactive. @default false */
  keepMounted?: boolean,
};

/** The content of a tab. Renders a `<div>` with `role="tabpanel"`, with `data-hidden` while its tab is inactive. */
const BaseTabsPanel = ({ className, ...otherProps }: BaseTabsPanelProps) => (
  <Tabs.Panel
    {...otherProps}
    className={cn(
      "focus-visible:outline-2",
      "focus-visible:outline-offset-2",
      className,
    )}
  />
);

export default BaseTabsPanel;
