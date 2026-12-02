"use client";
import { ContextMenu } from "@base-ui/react/context-menu";
import type { ReactNode } from "react";

type BaseContextMenuProps = {
  open?: boolean,
  defaultOpen?: boolean,
  /** Called with the new state and the DOM event that changed it (none when it was changed from code). */
  onOpenChange?: (open: boolean, event: Event | undefined) => void,
  /** Called after the open or close transition ends. */
  onOpenChangeComplete?: (open: boolean) => void,
  /** Keeps the menu from opening, so the browser's own context menu shows. */
  disabled?: boolean,
  /**
   * Moves focus from the last item back to the first with the arrow keys, and the other way around.
   * @default true
   */
  loopFocus?: boolean,
  /**
   * Highlights items under the pointer. Turn it off to style `:hover` apart from `data-highlighted`.
   * @default true
   */
  highlightItemOnHover?: boolean,
  /**
   * The arrow keys that move between items: up / down for `"vertical"`, left / right for `"horizontal"`.
   * @default "vertical"
   */
  orientation?: "vertical" | "horizontal",
  /** A `Trigger` and a `Popup`. */
  children?: ReactNode,
};

/** Groups the parts of a context menu, a menu that opens at the pointer on right click or long press. Renders no element. */
const BaseContextMenuRoot = ({ onOpenChange, ...otherProps }: BaseContextMenuProps) => (
  <ContextMenu.Root
    {...otherProps}
    onOpenChange={onOpenChange && ((open, details) => onOpenChange(open, details.event))}
  />
);

export default BaseContextMenuRoot;
