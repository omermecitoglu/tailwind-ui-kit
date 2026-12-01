"use client";
import { Accordion } from "@base-ui/react/accordion";
import { cn } from "cn";
import panelTransition from "./panelTransition";
import type { AccordionItemState } from "./BaseAccordionItem";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

export type AccordionPanelState = AccordionItemState & {
  /** `"starting"` while opening, `"ending"` while closing. */
  transitionStatus: "starting" | "ending" | "idle" | undefined,
};

type BaseAccordionPanelProps = ComponentProps<"div"> & {
  render?: RenderProp<"div", AccordionPanelState>,
  /** Keeps the panel in the DOM while closed. */
  keepMounted?: boolean,
  /** Lets the browser's page search find and open the panel. Overrides `keepMounted`. */
  hiddenUntilFound?: boolean,
};

/**
 * The item's collapsible content, with a height transition. Renders a `<div>`.
 * Put padding on an element inside it, so the panel can shrink to zero.
 */
const BaseAccordionPanel = ({ className, ...otherProps }: BaseAccordionPanelProps) => (
  <Accordion.Panel
    {...otherProps}
    className={cn(
      "[--disclosure-panel-height:var(--accordion-panel-height)]",
      panelTransition,
      className,
    )}
  />
);

export default BaseAccordionPanel;
