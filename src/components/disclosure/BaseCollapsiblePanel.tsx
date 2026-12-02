"use client";
import { Collapsible } from "@base-ui/react/collapsible";
import { cn } from "cn";
import panelTransition from "./panelTransition";
import type { CollapsibleState } from "./BaseCollapsibleRoot";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

export type CollapsiblePanelState = CollapsibleState & {
  /** `"starting"` while opening, `"ending"` while closing. */
  transitionStatus: "starting" | "ending" | "idle" | undefined,
};

type BaseCollapsiblePanelProps = ComponentProps<"div"> & {
  render?: RenderProp<"div", CollapsiblePanelState>,
  /** Keeps the panel in the DOM while closed. */
  keepMounted?: boolean,
  /** Lets the browser's page search find and open the panel. Overrides `keepMounted`. */
  hiddenUntilFound?: boolean,
};

/**
 * The collapsible content, with a height transition. Renders a `<div>`.
 * Put padding on an element inside it, so the panel can shrink to zero.
 */
const BaseCollapsiblePanel = ({ className, ...otherProps }: BaseCollapsiblePanelProps) => (
  <Collapsible.Panel
    {...otherProps}
    className={cn(
      "[--disclosure-panel-height:var(--collapsible-panel-height)]",
      panelTransition,
      className,
    )}
  />
);

export default BaseCollapsiblePanel;
