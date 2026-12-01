"use client";
import { Accordion } from "@base-ui/react/accordion";
import BaseAccordionItem from "./BaseAccordionItem";
import BaseAccordionPanel from "./BaseAccordionPanel";
import BaseAccordionTrigger from "./BaseAccordionTrigger";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

export type AccordionState<Value = unknown> = {
  /** The values of the open items. */
  value: Value[],
  disabled: boolean,
};

type BaseAccordionProps<Value = unknown> = Omit<ComponentProps<"div">, "defaultValue"> & {
  render?: RenderProp<"div", AccordionState<Value>>,
  /** The values of the open items (controlled). */
  value?: Value[],
  /** The values of the items open at first. */
  defaultValue?: Value[],
  /** Called with the values of the open items and the DOM event that changed them (none when changed from code). */
  onValueChange?: (value: Value[], event: Event | undefined) => void,
  /** Lets several items be open at once. */
  multiple?: boolean,
  /** Ignores user interaction on every item. */
  disabled?: boolean,
  /** Keeps closed panels in the DOM. */
  keepMounted?: boolean,
  /** Lets the browser's page search find and open closed panels. Overrides `keepMounted`. */
  hiddenUntilFound?: boolean,
};

/** Groups the items of an accordion. Renders a `<div>`. */
const BaseAccordion = <Value,>({ onValueChange, ...otherProps }: BaseAccordionProps<Value>) => (
  <Accordion.Root<Value>
    {...otherProps}
    onValueChange={onValueChange && ((value, details) => onValueChange(value, details.event))}
  />
);

export default Object.assign(BaseAccordion, {
  Item: BaseAccordionItem,
  Trigger: BaseAccordionTrigger,
  Panel: BaseAccordionPanel,
});
