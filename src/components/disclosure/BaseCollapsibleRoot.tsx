"use client";
import { Collapsible } from "@base-ui/react/collapsible";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

export type CollapsibleState = {
  /** Whether the panel is open. */
  open: boolean,
  disabled: boolean,
};

type BaseCollapsibleProps = ComponentProps<"div"> & {
  render?: RenderProp<"div", CollapsibleState>,
  /** Whether the panel is open (controlled). */
  open?: boolean,
  /** Whether the panel is open at first. */
  defaultOpen?: boolean,
  /** Called with the new state and the DOM event that changed it (none when changed from code). */
  onOpenChange?: (open: boolean, event: Event | undefined) => void,
  /** Ignores user interaction. */
  disabled?: boolean,
};

/** Groups a trigger with its panel. Renders a `<div>`, with `data-open` while the panel is open. */
const BaseCollapsibleRoot = ({ onOpenChange, ...otherProps }: BaseCollapsibleProps) => (
  <Collapsible.Root
    {...otherProps}
    onOpenChange={onOpenChange && ((open, details) => onOpenChange(open, details.event))}
  />
);

export default BaseCollapsibleRoot;
