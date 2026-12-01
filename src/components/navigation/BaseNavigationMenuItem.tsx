"use client";
import { NavigationMenu } from "@base-ui/react/navigation-menu";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

type BaseNavigationMenuItemProps = Omit<ComponentProps<"li">, "value"> & {
  render?: RenderProp<"li">,
  /** Identifies the item in the menu's `value`. Generated when missing. */
  value?: unknown,
};

/** An entry of the list: a link, or a trigger with its content. Renders an `<li>`. */
const BaseNavigationMenuItem = (props: BaseNavigationMenuItemProps) => <NavigationMenu.Item {...props} />;

export default BaseNavigationMenuItem;
