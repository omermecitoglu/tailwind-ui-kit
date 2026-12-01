"use client";
import { Menubar } from "@base-ui/react/menubar";
import { cn } from "cn";
import BaseMenu from "./BaseMenu";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

export type MenubarState = {
  orientation: "horizontal" | "vertical",
  /** Whether the menubar is modal. */
  modal: boolean,
  /** Whether one of its menus is open. */
  hasSubmenuOpen: boolean,
};

type BaseMenubarProps = ComponentProps<"div"> & {
  render?: RenderProp<"div", MenubarState>,
  /**
   * While a menu is open, page scroll is locked and the rest of the page ignores the pointer.
   * Replaces the `modal` prop of the menus inside it.
   * @default true
   */
  modal?: boolean,
  /** Disables every menu in the menubar. */
  disabled?: boolean,
  /**
   * The direction of the menubar, and the arrow keys that move between its triggers.
   * @default "horizontal"
   */
  orientation?: "horizontal" | "vertical",
  /**
   * Moves focus from the last trigger back to the first with the arrow keys, and the other way around.
   * @default true
   */
  loopFocus?: boolean,
};

/**
 * The container for an application's menus (`BaseMenu`, also attached as `BaseMenubar.Menu`).
 * Once one menu is open, hovering another trigger opens its menu, and the arrow keys move between them.
 * Renders a `<div>` (`role="menubar"`, `flex`, a column when vertical) with `data-orientation`,
 * `data-modal` and `data-has-submenu-open` (while one of its menus is open).
 */
const BaseMenubar = ({ className, ...otherProps }: BaseMenubarProps) => (
  <Menubar {...otherProps} className={cn("flex", "data-[orientation=vertical]:flex-col", className)} />
);

export default Object.assign(BaseMenubar, {
  Menu: BaseMenu,
});
