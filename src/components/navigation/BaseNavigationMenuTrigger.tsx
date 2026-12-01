"use client";
import { NavigationMenu } from "@base-ui/react/navigation-menu";
import { cn } from "cn";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

export type NavigationMenuTriggerState = {
  /** Whether the content of this trigger's item is open. */
  open: boolean,
  disabled: boolean,
};

type BaseNavigationMenuTriggerProps = ComponentProps<"button"> & {
  render?: RenderProp<"button", NavigationMenuTriggerState>,
  /** Ignores user interaction. */
  disabled?: boolean,
  /** Set to `false` when `render` doesn't render a `<button>`. */
  nativeButton?: boolean,
};

/**
 * A button that opens its item's content, on click or hover. Renders a `<button>` (an `inline-flex` row with
 * a focus outline), with `data-popup-open` while its content is open.
 */
const BaseNavigationMenuTrigger = ({ className, ...otherProps }: BaseNavigationMenuTriggerProps) => (
  <NavigationMenu.Trigger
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

export default BaseNavigationMenuTrigger;
