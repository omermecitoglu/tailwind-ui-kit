"use client";
import { Accordion } from "@base-ui/react/accordion";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

export type AccordionItemState = {
  /** Whether the item's panel is open. */
  open: boolean,
  disabled: boolean,
  /** The item's position in the accordion. */
  index: number,
};

type BaseAccordionItemProps = ComponentProps<"div"> & {
  render?: RenderProp<"div", AccordionItemState>,
  /** Identifies the item in the accordion's `value`. Generated when missing. */
  value?: unknown,
  disabled?: boolean,
  /** Called with the new state and the DOM event that changed it (none when changed from code). */
  onOpenChange?: (open: boolean, event: Event | undefined) => void,
};

/** Groups a trigger with its panel. Renders a `<div>`, with `data-open` while its panel is open. */
const BaseAccordionItem = ({ onOpenChange, ...otherProps }: BaseAccordionItemProps) => (
  <Accordion.Item
    {...otherProps}
    onOpenChange={onOpenChange && ((open, details) => onOpenChange(open, details.event))}
  />
);

export default BaseAccordionItem;
