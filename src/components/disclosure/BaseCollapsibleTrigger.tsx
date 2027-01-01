"use client";
import { Collapsible } from "@base-ui/react/collapsible";
import { cn } from "cn";
import type { CollapsibleState } from "./BaseCollapsibleRoot";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps, ReactNode } from "react";

type BaseCollapsibleTriggerProps = ComponentProps<"button"> & {
  render?: RenderProp<"button", CollapsibleState>,
  /** Shown after the text, e.g. a chevron. Rotate it with `iconClassName="in-data-panel-open:rotate-180"`. */
  icon?: ReactNode,
  /** Classes for the `<span>` around the icon. */
  iconClassName?: string,
  /** Set to `false` when `render` doesn't render a `<button>`. */
  nativeButton?: boolean,
};

/** A button that opens and closes the panel. Renders a `<button>`, with `data-panel-open` while the panel is open. */
const BaseCollapsibleTrigger = ({
  icon,
  iconClassName,
  className,
  children,
  ...otherProps
}: BaseCollapsibleTriggerProps) => (
  <Collapsible.Trigger
    {...otherProps}
    className={cn(
      "inline-flex",
      "items-center",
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
  </Collapsible.Trigger>
);

export default BaseCollapsibleTrigger;
