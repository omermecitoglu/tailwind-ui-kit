"use client";
import { Menu } from "@base-ui/react/menu";
import { cn } from "cn";
import { splitClassName } from "../../utils/split-class-name";
import type { MenuAlign, MenuInteractionType, MenuSide } from "./menuTypes";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps, ReactNode, RefObject } from "react";

export type MenuPopupState = {
  open: boolean,
  side: MenuSide,
  align: MenuAlign,
  /** Whether the popup belongs to a submenu. */
  nested: boolean,
};

export type MenuPositionerState = MenuPopupState & {
  /** Whether the trigger the popup is placed against is scrolled out of view. */
  anchorHidden: boolean,
};

export type MenuArrowState = {
  open: boolean,
  side: MenuSide,
  align: MenuAlign,
  /** Whether the arrow can't point at the center of the trigger. */
  uncentered: boolean,
};

export type MenuBackdropState = {
  open: boolean,
};

/**
 * - `true`: the default (the trigger, or the element focused before the menu opened).
 * - `false`: don't move focus.
 * - a ref: focus that element.
 * - a function: return an element, `true` for the default, or `false` / `undefined` to not move focus.
 */
export type MenuFocusTarget = boolean |
  RefObject<HTMLElement | null> |
  ((interactionType: MenuInteractionType) => boolean | HTMLElement | null | void);

/** Computes an offset from the popup's placement and the sizes of the trigger and the popup. */
export type MenuOffsetFunction = (data: {
  side: MenuSide,
  align: MenuAlign,
  anchor: { width: number, height: number },
  positioner: { width: number, height: number },
}) => number;

/** How the popup avoids the edges of `collisionBoundary`. */
export type MenuCollisionAvoidance = {
  side?: "flip" | "none",
  align?: "flip" | "shift" | "none",
  fallbackAxisSide?: "start" | "end" | "none",
} | {
  side?: "shift" | "none",
  align?: "shift" | "none",
  fallbackAxisSide?: "start" | "end" | "none",
};

type Rect = { x: number, y: number, width: number, height: number };

type BaseMenuPopupProps = ComponentProps<"div"> & {
  render?: RenderProp<"div", MenuPopupState>,
  /** The element focused when the menu closes. */
  finalFocus?: MenuFocusTarget,
  // Portal
  /** Where the popup is portaled to. Defaults to `<body>`. */
  container?: HTMLElement | ShadowRoot | RefObject<HTMLElement | ShadowRoot | null> | null,
  /** Keeps the popup in the DOM while the menu is closed. */
  keepMounted?: boolean,
  // Positioner
  /** The element the popup is placed against. Defaults to the trigger. */
  anchor?: Element | RefObject<Element | null> | (() => Element | null) | null,
  /** @default "absolute" */
  positionMethod?: "absolute" | "fixed",
  /** Defaults to `"bottom"`, and to `"inline-end"` in submenus. */
  side?: MenuSide,
  /** Distance from the trigger in pixels. @default 0 */
  sideOffset?: number | MenuOffsetFunction,
  /** Defaults to `"center"`, and to `"start"` in submenus. */
  align?: MenuAlign,
  /** Shift along the side in pixels. @default 0 */
  alignOffset?: number | MenuOffsetFunction,
  /** @default "clipping-ancestors" */
  collisionBoundary?: "clipping-ancestors" | Element | Element[] | Rect,
  /** Space kept from the boundary's edges, in pixels. @default 5 */
  collisionPadding?: number | { top?: number, right?: number, bottom?: number, left?: number },
  collisionAvoidance?: MenuCollisionAvoidance,
  /** Keeps the popup in view while the trigger is scrolled out of view. */
  sticky?: boolean,
  /** Minimum distance between the arrow and the popup's corners, in pixels. @default 5 */
  arrowPadding?: number,
  /** Stops following the trigger when it moves (e.g. on scroll). */
  disableAnchorTracking?: boolean,
  /** Replaces the element that positions the popup. Give it e.g. a `z-index`. */
  renderPositioner?: RenderProp<"div", MenuPositionerState>,
  // Backdrop
  /** Renders a `fixed inset-0` backdrop under the popup. Off by default. */
  backdrop?: boolean,
  /** A `className` on the element replaces the kit's conflicting classes. */
  renderBackdrop?: RenderProp<"div", MenuBackdropState>,
  // Arrow
  /** The arrow's content (e.g. an `<svg>`). The arrow is rendered when this or `renderArrow` is given. */
  arrow?: ReactNode,
  renderArrow?: RenderProp<"div", MenuArrowState>,
};

/**
 * The floating container of the items, with its portal, positioner and an optional backdrop and arrow.
 * Never taller than the space left in the viewport. Renders a `<div>`.
 */
const BaseMenuPopup = ({
  container,
  keepMounted,
  anchor,
  positionMethod,
  side,
  sideOffset,
  align,
  alignOffset,
  collisionBoundary,
  collisionPadding,
  collisionAvoidance,
  sticky,
  arrowPadding,
  disableAnchorTracking,
  renderPositioner,
  backdrop = false,
  renderBackdrop,
  arrow,
  renderArrow,
  className,
  children,
  ...otherProps
}: BaseMenuPopupProps) => {
  const backdropElement = splitClassName(renderBackdrop);
  return (
    <Menu.Portal container={container} keepMounted={keepMounted}>
      {backdrop && (
        <Menu.Backdrop
          render={backdropElement.render}
          className={cn("fixed inset-0", backdropElement.className)}
        />
      )}
      <Menu.Positioner
        anchor={anchor}
        positionMethod={positionMethod}
        side={side}
        sideOffset={sideOffset}
        align={align}
        alignOffset={alignOffset}
        collisionBoundary={collisionBoundary}
        collisionPadding={collisionPadding}
        collisionAvoidance={collisionAvoidance}
        sticky={sticky}
        arrowPadding={arrowPadding}
        disableAnchorTracking={disableAnchorTracking}
        render={renderPositioner}
        className="outline-none"
      >
        <Menu.Popup
          {...otherProps}
          className={cn(
            "flex",
            "flex-col",
            "max-h-(--available-height)",
            "max-w-(--available-width)",
            "origin-(--transform-origin)",
            "outline-none",
            "transition-[opacity,scale]",
            "duration-150",
            "data-ending-style:scale-95",
            "data-ending-style:opacity-0",
            "data-starting-style:scale-95",
            "data-starting-style:opacity-0",
            className,
          )}
        >
          {(typeof arrow !== "undefined" || renderArrow) && (
            <Menu.Arrow render={renderArrow}>{arrow}</Menu.Arrow>
          )}
          {children}
        </Menu.Popup>
      </Menu.Positioner>
    </Menu.Portal>
  );
};

export default BaseMenuPopup;
