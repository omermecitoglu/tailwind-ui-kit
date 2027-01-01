"use client";
import { Accordion } from "@base-ui/react/accordion";
import { cn } from "cn";
import type { AccordionItemState } from "./BaseAccordionItem";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps, ReactNode } from "react";

type BaseAccordionTriggerProps = ComponentProps<"button"> & {
  render?: RenderProp<"button", AccordionItemState>,
  /** Shown after the text, e.g. a chevron. Rotate it with `iconClassName="in-data-panel-open:rotate-180"`. */
  icon?: ReactNode,
  /** Classes for the `<span>` around the icon. */
  iconClassName?: string,
  /** Classes for the heading around the trigger. */
  headerClassName?: string,
  /** Replaces the heading around the trigger, e.g. `<h2 />` for another level. */
  renderHeader?: RenderProp<"h3", AccordionItemState>,
  /** Set to `false` when `render` doesn't render a `<button>`. */
  nativeButton?: boolean,
};

/**
 * A button that opens and closes its item's panel, inside the heading that labels the panel.
 * Renders an `<h3>` around a `<button>`, with `data-panel-open` while the panel is open.
 */
const BaseAccordionTrigger = ({
  icon,
  iconClassName,
  headerClassName,
  renderHeader,
  className,
  children,
  ...otherProps
}: BaseAccordionTriggerProps) => (
  <Accordion.Header className={headerClassName} render={renderHeader}>
    <Accordion.Trigger
      {...otherProps}
      className={cn(
        "flex",
        "w-full",
        "items-center",
        "justify-between",
        "gap-2",
        "text-left",
        "cursor-pointer",
        "focus-visible:outline-2",
        "focus-visible:outline-offset-2",
        "data-disabled:cursor-default",
        className,
      )}
    >
      {children}
      {icon && (
        <span
          aria-hidden="true"
          className={cn(
            "flex",
            "shrink-0",
            "transition-transform",
            "duration-150",
            "motion-reduce:transition-none",
            iconClassName,
          )}
        >
          {icon}
        </span>
      )}
    </Accordion.Trigger>
  </Accordion.Header>
);

export default BaseAccordionTrigger;
