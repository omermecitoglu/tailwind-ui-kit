"use client";
import { Tabs } from "@base-ui/react/tabs";
import { cn } from "cn";
import type { TabsState } from "./tabsTypes";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

export type TabsTabState = TabsState & {
  /** Whether the tab is the active one. */
  active: boolean,
  disabled: boolean,
};

type BaseTabsTabProps = Omit<ComponentProps<"button">, "value"> & {
  render?: RenderProp<"button", TabsTabState>,
  /** Identifies the tab in the tabs' `value`, and links it to the panel with the same `value`. */
  value: unknown,
  /** Ignores user interaction. A disabled first tab isn't picked when the tabs have no `defaultValue`. */
  disabled?: boolean,
  /** Set to `false` when `render` doesn't render a `<button>`. */
  nativeButton?: boolean,
};

/** A button that activates its panel. Renders a `<button>` with `role="tab"`, with `data-active` while active. */
const BaseTabsTab = ({ className, ...otherProps }: BaseTabsTabProps) => (
  <Tabs.Tab
    {...otherProps}
    className={cn(
      "inline-flex",
      "items-center",
      "justify-center",
      "gap-2",
      "whitespace-nowrap",
      "cursor-pointer",
      "focus-visible:outline-2",
      "focus-visible:outline-offset-2",
      "data-disabled:cursor-not-allowed",
      className,
    )}
  />
);

export default BaseTabsTab;
