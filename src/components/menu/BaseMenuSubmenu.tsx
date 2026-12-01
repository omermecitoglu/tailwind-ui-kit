"use client";
import { Menu } from "@base-ui/react/menu";
import type { ReactNode } from "react";

type BaseMenuSubmenuProps = {
  open?: boolean,
  defaultOpen?: boolean,
  /** Called with the new state and the DOM event that changed it (none when it was changed from code). */
  onOpenChange?: (open: boolean, event: Event | undefined) => void,
  /** Called after the open or close transition ends. */
  onOpenChangeComplete?: (open: boolean) => void,
  /** Ignores user interaction. */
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
  /** Closes the whole menu on Escape, instead of only the submenu. */
  closeParentOnEsc?: boolean,
  /** A `SubmenuTrigger` and a `Popup`. */
  children?: ReactNode,
};

/** Groups a submenu's trigger and popup. Put it among the items of a menu. Renders no element. */
const BaseMenuSubmenu = ({ onOpenChange, ...otherProps }: BaseMenuSubmenuProps) => (
  <Menu.SubmenuRoot
    {...otherProps}
    onOpenChange={onOpenChange && ((open, details) => onOpenChange(open, details.event))}
  />
);

export default BaseMenuSubmenu;
