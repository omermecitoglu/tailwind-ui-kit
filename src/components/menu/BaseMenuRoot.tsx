"use client";
import { Menu } from "@base-ui/react/menu";
import { type MenuHandle, toBaseUIHandle } from "./createMenuHandle";
import { type MenuRootSharedProps, splitFilterProps } from "./menuTypes";
import type { ComponentProps, ReactNode } from "react";

type BaseMenuProps<Payload = unknown> = MenuRootSharedProps & {
  /**
   * Called with the new state, the DOM event that changed it (none when it was changed from code)
   * and the trigger that opened or closed it (none when no trigger did).
   */
  onOpenChange?: (open: boolean, event: Event | undefined, trigger: Element | undefined) => void,
  /**
   * - `true`: page scroll is locked and the rest of the page ignores the pointer.
   * - `false`: the rest of the page stays usable.
   *
   * Menus opened by hover are never modal.
   * @default true
   */
  modal?: boolean,
  /** Connects triggers placed outside the menu, and opens it from code. Create one with `createMenuHandle()`. */
  handle?: MenuHandle<Payload>,
  /** The `id` of the trigger the menu belongs to, for a controlled menu with several triggers. */
  triggerId?: string | null,
  /** The `id` of the trigger an initially open menu belongs to. */
  defaultTriggerId?: string | null,
  /** The menu's parts, or a function that gets the payload of the trigger that opened it. */
  children?: ReactNode | ((context: { payload: Payload | undefined }) => ReactNode),
};

/** Groups the parts of a menu and holds its open state. Renders no element. */
const BaseMenuRoot = <Payload,>(props: BaseMenuProps<Payload>) => {
  const { filterProps, rootProps: { handle, onOpenChange, onItemHighlighted, ...otherProps } } = splitFilterProps(props);
  const root = (
    <Menu.Root
      {...otherProps as ComponentProps<typeof Menu.Root<Payload>>}
      handle={handle && toBaseUIHandle(handle) as Menu.Handle<Payload>}
      onOpenChange={onOpenChange && ((open, details) => onOpenChange(open, details.event, details.trigger))}
      onItemHighlighted={onItemHighlighted && ((item, details) => (
        onItemHighlighted(item, { reason: details.reason, label: details.label })
      ))}
    />
  );
  return filterProps ? <Menu.FilterProvider {...filterProps}>{root}</Menu.FilterProvider> : root;
};

export default BaseMenuRoot;
