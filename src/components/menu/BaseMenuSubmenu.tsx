"use client";
import { Menu } from "@base-ui/react/menu";
import { type MenuRootSharedProps, splitFilterProps } from "./menuTypes";
import type { ComponentProps, ReactNode } from "react";

type BaseMenuSubmenuProps = MenuRootSharedProps & {
  /** Called with the new state and the DOM event that changed it (none when it was changed from code). */
  onOpenChange?: (open: boolean, event: Event | undefined) => void,
  /** Makes Escape close the whole menu instead of only this submenu. */
  closeParentOnEsc?: boolean,
  /** A `BaseMenu.SubmenuTrigger` and a `BaseMenu.Popup`. */
  children?: ReactNode,
};

/** Groups the parts of a submenu: put it inside a `BaseMenu.Popup`. Renders no element. */
const BaseMenuSubmenu = (props: BaseMenuSubmenuProps) => {
  const { filterProps, rootProps: { onOpenChange, onItemHighlighted, ...otherProps } } = splitFilterProps(props);
  const root = (
    <Menu.SubmenuRoot
      {...otherProps as ComponentProps<typeof Menu.SubmenuRoot>}
      onOpenChange={onOpenChange && ((open, details) => onOpenChange(open, details.event))}
      onItemHighlighted={onItemHighlighted && ((item, details) => (
        onItemHighlighted(item, { reason: details.reason, label: details.label })
      ))}
    />
  );
  return filterProps ? <Menu.FilterProvider {...filterProps}>{root}</Menu.FilterProvider> : root;
};

export default BaseMenuSubmenu;
