"use client";
import { NavigationMenu } from "@base-ui/react/navigation-menu";
import BaseNavigationMenuArrow from "./BaseNavigationMenuArrow";
import BaseNavigationMenuContent from "./BaseNavigationMenuContent";
import BaseNavigationMenuIcon from "./BaseNavigationMenuIcon";
import BaseNavigationMenuItem from "./BaseNavigationMenuItem";
import BaseNavigationMenuLink from "./BaseNavigationMenuLink";
import BaseNavigationMenuList from "./BaseNavigationMenuList";
import BaseNavigationMenuPopup from "./BaseNavigationMenuPopup";
import BaseNavigationMenuTrigger from "./BaseNavigationMenuTrigger";
import BaseNavigationMenuViewport from "./BaseNavigationMenuViewport";
import type { NavigationMenuOrientation } from "./navigationMenuTypes";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps, RefObject } from "react";

export type NavigationMenuState = {
  /** Whether an item's content is open. */
  open: boolean,
  /** Whether the menu is inside another navigation menu's content. */
  nested: boolean,
};

/** Imperative actions, through `actionsRef`. */
export type NavigationMenuActions = {
  /** Closes the open content. */
  close: () => void,
};

type BaseNavigationMenuProps<Value = unknown> = Omit<ComponentProps<"nav">, "defaultValue"> & {
  render?: RenderProp<"nav", NavigationMenuState>,
  /** The `value` of the item whose content is open (controlled). `null` closes the menu. */
  value?: Value | null,
  /** The `value` of the item whose content is open at first. @default null */
  defaultValue?: Value | null,
  /** Called with the `value` of the newly open item (`null` when the menu closes) and the DOM event that changed it. */
  onValueChange?: (value: Value | null, event: Event | undefined) => void,
  /** Called after the open or close transition ends. */
  onOpenChangeComplete?: (open: boolean) => void,
  /** The wait before a hovered trigger opens its content, in milliseconds. @default 50 */
  delay?: number,
  /** The wait before the content closes once the pointer leaves, in milliseconds. @default 50 */
  closeDelay?: number,
  /** The direction of the list, and of the arrow keys that move between its items. @default "horizontal" */
  orientation?: NavigationMenuOrientation,
  /** Imperative actions, e.g. `actionsRef.current?.close()`. */
  actionsRef?: RefObject<NavigationMenuActions | null>,
};

/**
 * Groups the parts of a navigation menu and holds which item is open.
 * Renders a `<nav>`, or a `<div>` when nested inside another navigation menu's content.
 */
const BaseNavigationMenu = <Value,>({ onValueChange, actionsRef, ...otherProps }: BaseNavigationMenuProps<Value>) => (
  <NavigationMenu.Root
    {...otherProps}
    actionsRef={actionsRef as ComponentProps<typeof NavigationMenu.Root>["actionsRef"]}
    onValueChange={onValueChange && ((value: Value | null, details) => onValueChange(value, details.event))}
  />
);

export default Object.assign(BaseNavigationMenu, {
  List: BaseNavigationMenuList,
  Item: BaseNavigationMenuItem,
  Trigger: BaseNavigationMenuTrigger,
  Icon: BaseNavigationMenuIcon,
  Content: BaseNavigationMenuContent,
  Link: BaseNavigationMenuLink,
  Popup: BaseNavigationMenuPopup,
  Arrow: BaseNavigationMenuArrow,
  Viewport: BaseNavigationMenuViewport,
});
