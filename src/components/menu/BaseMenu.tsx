"use client";
import { Menu } from "@base-ui/react/menu";
import BaseMenuArrow from "./BaseMenuArrow";
import BaseMenuCheckboxItem from "./BaseMenuCheckboxItem";
import BaseMenuClear from "./BaseMenuClear";
import BaseMenuEmpty from "./BaseMenuEmpty";
import BaseMenuGroup from "./BaseMenuGroup";
import BaseMenuGroupLabel from "./BaseMenuGroupLabel";
import BaseMenuInput from "./BaseMenuInput";
import BaseMenuItem from "./BaseMenuItem";
import BaseMenuLinkItem from "./BaseMenuLinkItem";
import BaseMenuList from "./BaseMenuList";
import BaseMenuPopup from "./BaseMenuPopup";
import BaseMenuRadioGroup from "./BaseMenuRadioGroup";
import BaseMenuRadioItem from "./BaseMenuRadioItem";
import BaseMenuSeparator from "./BaseMenuSeparator";
import BaseMenuSubmenu from "./BaseMenuSubmenu";
import BaseMenuSubmenuTrigger from "./BaseMenuSubmenuTrigger";
import BaseMenuTrigger from "./BaseMenuTrigger";
import BaseMenuViewport from "./BaseMenuViewport";
import { type MenuHandle, toBaseUIHandle } from "./createMenuHandle";
import { type MenuRootSharedProps, splitFilterProps } from "./menuTypes";
import type { ComponentProps, ReactNode } from "react";

type BaseMenuProps<Payload = unknown> = MenuRootSharedProps & {
  /** Called with the new state and the DOM event that changed it (none when it was changed from code). */
  onOpenChange?: (open: boolean, event: Event | undefined) => void,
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
const BaseMenu = <Payload,>(props: BaseMenuProps<Payload>) => {
  const { filterProps, rootProps: { handle, onOpenChange, onItemHighlighted, ...otherProps } } = splitFilterProps(props);
  const root = (
    <Menu.Root
      {...otherProps as ComponentProps<typeof Menu.Root<Payload>>}
      handle={handle && toBaseUIHandle(handle) as Menu.Handle<Payload>}
      onOpenChange={onOpenChange && ((open, details) => onOpenChange(open, details.event))}
      onItemHighlighted={onItemHighlighted && ((item, details) => (
        onItemHighlighted(item, { reason: details.reason, label: details.label })
      ))}
    />
  );
  return filterProps ? <Menu.FilterProvider {...filterProps}>{root}</Menu.FilterProvider> : root;
};

export default Object.assign(BaseMenu, {
  Trigger: BaseMenuTrigger,
  Popup: BaseMenuPopup,
  Arrow: BaseMenuArrow,
  Viewport: BaseMenuViewport,
  Item: BaseMenuItem,
  LinkItem: BaseMenuLinkItem,
  CheckboxItem: BaseMenuCheckboxItem,
  RadioGroup: BaseMenuRadioGroup,
  RadioItem: BaseMenuRadioItem,
  Group: BaseMenuGroup,
  GroupLabel: BaseMenuGroupLabel,
  Separator: BaseMenuSeparator,
  Submenu: BaseMenuSubmenu,
  SubmenuTrigger: BaseMenuSubmenuTrigger,
  Input: BaseMenuInput,
  Clear: BaseMenuClear,
  Empty: BaseMenuEmpty,
  List: BaseMenuList,
});
