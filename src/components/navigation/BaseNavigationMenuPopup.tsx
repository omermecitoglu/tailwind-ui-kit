"use client";
import { NavigationMenu } from "@base-ui/react/navigation-menu";
import { cn } from "cn";
import { splitClassName } from "../../utils/split-class-name";
import type { NavigationMenuAlign, NavigationMenuSide, NavigationMenuTransitionStatus } from "./navigationMenuTypes";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps, RefObject } from "react";

export type NavigationMenuPopupState = {
  open: boolean,
  transitionStatus: NavigationMenuTransitionStatus,
  side: NavigationMenuSide,
  align: NavigationMenuAlign,
  /** Whether the anchor is scrolled out of view. */
  anchorHidden: boolean,
};

export type NavigationMenuPositionerState = {
  open: boolean,
  side: NavigationMenuSide,
  align: NavigationMenuAlign,
  /** Whether the anchor is scrolled out of view. */
  anchorHidden: boolean,
  /** Whether transitions are skipped, also set as `data-instant`. */
  instant: boolean,
};

export type NavigationMenuBackdropState = {
  open: boolean,
  transitionStatus: NavigationMenuTransitionStatus,
};

/** Computes an offset from the popup's placement and the sizes of the anchor and the popup. */
export type NavigationMenuOffsetFunction = (data: {
  side: NavigationMenuSide,
  align: NavigationMenuAlign,
  anchor: { width: number, height: number },
  positioner: { width: number, height: number },
}) => number;

/** How the popup avoids the edges of `collisionBoundary`. */
export type NavigationMenuCollisionAvoidance = {
  side?: "flip" | "none",
  align?: "flip" | "shift" | "none",
  fallbackAxisSide?: "start" | "end" | "none",
} | {
  side?: "shift" | "none",
  align?: "shift" | "none",
  fallbackAxisSide?: "start" | "end" | "none",
};

type Rect = { x: number, y: number, width: number, height: number };

type BaseNavigationMenuPopupProps = ComponentProps<"nav"> & {
  render?: RenderProp<"nav", NavigationMenuPopupState>,
  /** The side of the anchor the popup is placed on. It flips when there's no room. @default "bottom" */
  side?: NavigationMenuSide,
  /** How the popup is aligned to that side. @default "center" */
  align?: NavigationMenuAlign,
  /** The gap between the anchor and the popup, in pixels, or a function of the placement and sizes. */
  sideOffset?: number | NavigationMenuOffsetFunction,
  /** Moves the popup along the anchor's side, in pixels, or a function of the placement and sizes. */
  alignOffset?: number | NavigationMenuOffsetFunction,
  /**
   * The space kept between the popup and the edges of the viewport, in pixels.
   * @default 5
   */
  collisionPadding?: number | { top?: number, right?: number, bottom?: number, left?: number },
  /** The area the popup stays inside. @default "clipping-ancestors" */
  collisionBoundary?: "clipping-ancestors" | Element | Element[] | Rect,
  collisionAvoidance?: NavigationMenuCollisionAvoidance,
  /** The element the popup is placed against. Defaults to the open item's trigger. */
  anchor?: Element | RefObject<Element | null> | (() => Element | null) | null,
  /** Stops following the anchor when it moves (e.g. on scroll). */
  disableAnchorTracking?: boolean,
  /**
   * The minimum distance between an `Arrow` and the popup's corners, in pixels.
   * @default 5
   */
  arrowPadding?: number,
  /** Keeps the popup in view while its anchor scrolls out of view. */
  sticky?: boolean,
  /**
   * The CSS `position` of the positioner. Use `"fixed"` when the anchor is inside a fixed container.
   * @default "absolute"
   */
  positionMethod?: "absolute" | "fixed",
  /** Classes for the positioner, the `<div>` around the popup that places it. */
  positionerClassName?: string,
  /** Style or replace the positioner. A `className` on the element wins over the kit's conflicting classes. */
  renderPositioner?: RenderProp<"div", NavigationMenuPositionerState>,
  /** Where the popup is portaled to. Defaults to `<body>`. */
  container?: HTMLElement | ShadowRoot | RefObject<HTMLElement | ShadowRoot | null> | null,
  /** Keeps the popup in the DOM while the menu is closed. */
  keepMounted?: boolean,
  /** Renders a backdrop behind the popup. It is a transparent full-screen layer until you style it. */
  backdrop?: boolean,
  /** Style or replace the backdrop. A `className` on the element wins over the kit's conflicting classes. */
  renderBackdrop?: RenderProp<"div", NavigationMenuBackdropState>,
};

/**
 * The popup that shows the open item's content, with its portal and positioner (and an optional backdrop).
 * Put a `Viewport` inside it. It takes the size of the open content (`--popup-width` / `--popup-height`),
 * and moves and resizes with a transition when another item opens.
 * Renders a `<nav>` with `data-side`, `data-align`, `data-open` / `data-closed` and transition attributes.
 */
const BaseNavigationMenuPopup = ({
  side,
  align,
  sideOffset,
  alignOffset,
  collisionPadding,
  collisionBoundary,
  collisionAvoidance,
  anchor,
  disableAnchorTracking,
  arrowPadding,
  sticky,
  positionMethod,
  positionerClassName,
  renderPositioner,
  container,
  keepMounted,
  backdrop = false,
  renderBackdrop,
  className,
  ...otherProps
}: BaseNavigationMenuPopupProps) => {
  const backdropElement = splitClassName(renderBackdrop);
  const positionerElement = splitClassName(renderPositioner);
  return (
    <NavigationMenu.Portal container={container} keepMounted={keepMounted}>
      {backdrop && (
        <NavigationMenu.Backdrop
          render={backdropElement.render}
          className={cn("fixed", "inset-0", backdropElement.className)}
        />
      )}
      <NavigationMenu.Positioner
        side={side}
        align={align}
        sideOffset={sideOffset}
        alignOffset={alignOffset}
        collisionPadding={collisionPadding}
        collisionBoundary={collisionBoundary}
        collisionAvoidance={collisionAvoidance}
        anchor={anchor}
        disableAnchorTracking={disableAnchorTracking}
        arrowPadding={arrowPadding}
        sticky={sticky}
        positionMethod={positionMethod}
        render={positionerElement.render}
        className={cn(
          "z-50",
          "transition-[top,left,right,bottom]",
          "duration-300",
          "ease-out",
          "data-instant:transition-none",
          "motion-reduce:transition-none",
          positionerClassName,
          positionerElement.className,
        )}
      >
        <NavigationMenu.Popup
          {...otherProps}
          className={cn(
            "relative",
            "h-(--popup-height)",
            "w-(--popup-width)",
            "origin-(--transform-origin)",
            "transition-[opacity,scale,width,height]",
            "duration-300",
            "ease-out",
            "data-ending-style:scale-95",
            "data-ending-style:opacity-0",
            "data-ending-style:duration-150",
            "data-starting-style:scale-95",
            "data-starting-style:opacity-0",
            "motion-reduce:transition-none",
            className,
          )}
        />
      </NavigationMenu.Positioner>
    </NavigationMenu.Portal>
  );
};

export default BaseNavigationMenuPopup;
