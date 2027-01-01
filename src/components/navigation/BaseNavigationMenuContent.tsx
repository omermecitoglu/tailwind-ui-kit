"use client";
import { NavigationMenu } from "@base-ui/react/navigation-menu";
import { cn } from "cn";
import type { NavigationMenuActivationDirection, NavigationMenuTransitionStatus } from "./navigationMenuTypes";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

export type NavigationMenuContentState = {
  open: boolean,
  transitionStatus: NavigationMenuTransitionStatus,
  /** Where this content's trigger is, relative to the one open before it. */
  activationDirection: NavigationMenuActivationDirection,
};

type BaseNavigationMenuContentProps = ComponentProps<"div"> & {
  render?: RenderProp<"div", NavigationMenuContentState>,
  /** Keeps the content in the DOM while it's closed, e.g. so crawlers see its links. */
  keepMounted?: boolean,
};

/**
 * What a trigger opens. Put it next to the trigger, inside its `Item`: it is shown inside the menu's `Viewport`.
 * Renders a `<div>` with `data-open` / `data-closed`, `data-activation-direction` and transition attributes.
 * It fades, and slides in from the side of the previous trigger.
 */
const BaseNavigationMenuContent = ({ className, ...otherProps }: BaseNavigationMenuContentProps) => (
  <NavigationMenu.Content
    {...otherProps}
    className={cn(
      "h-full",
      "w-max",
      "transition-[opacity,translate]",
      "duration-300",
      "ease-out",
      "data-starting-style:opacity-0",
      "data-ending-style:opacity-0",
      "data-starting-style:data-[activation-direction=left]:-translate-x-1/2",
      "data-starting-style:data-[activation-direction=right]:translate-x-1/2",
      "data-ending-style:data-[activation-direction=left]:translate-x-1/2",
      "data-ending-style:data-[activation-direction=right]:-translate-x-1/2",
      "motion-reduce:transition-none",
      className,
    )}
  />
);

export default BaseNavigationMenuContent;
