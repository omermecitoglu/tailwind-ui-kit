"use client";
import { Popover } from "@base-ui/react/popover";
import { cn } from "cn";
import { splitClassName } from "../../utils/split-class-name";
import { popupTransitionClassNames } from "./popupStyles";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps, RefObject } from "react";

export type PopoverSide = "top" | "bottom" | "left" | "right" | "inline-start" | "inline-end";

export type PopoverAlign = "start" | "center" | "end";

/**
 * Why the transition is skipped, also set as `data-instant`: `"click"` when opened or closed by a keyboard click,
 * `"dismiss"` when closed by Escape or an outside click, `"focus"` when closed because focus left it,
 * `"trigger-change"` when it moves from one trigger to another. Empty otherwise.
 */
export type PopoverInstant = "click" | "dismiss" | "focus" | "trigger-change" | undefined;

export type PopoverPopupState = {
  open: boolean,
  side: PopoverSide,
  align: PopoverAlign,
  instant: PopoverInstant,
};

export type PopoverPositionerState = {
  open: boolean,
  side: PopoverSide,
  align: PopoverAlign,
  /** Whether the anchor is scrolled out of view. */
  anchorHidden: boolean,
};

export type PopoverBackdropState = {
  open: boolean,
};

/** How the popover was opened or closed. Empty when it's unknown. */
export type PopoverInteractionType = "mouse" | "touch" | "pen" | "keyboard" | "";

/**
 * - `true`: the default.
 * - `false`: don't move focus.
 * - a ref: focus that element.
 * - a function: return an element, `true` / `null` for the default, or `false` / `undefined` to not move focus.
 */
export type PopoverFocusTarget = boolean |
  RefObject<HTMLElement | null> |
  ((interactionType: PopoverInteractionType) => boolean | HTMLElement | null | void);

/** Computes an offset from the popup's placement and the sizes of the anchor and the popup. */
export type PopoverOffsetFunction = (data: {
  side: PopoverSide,
  align: PopoverAlign,
  anchor: { width: number, height: number },
  positioner: { width: number, height: number },
}) => number;

/** How the popup avoids the edges of `collisionBoundary`. */
export type PopoverCollisionAvoidance = {
  side?: "flip" | "none",
  align?: "flip" | "shift" | "none",
  fallbackAxisSide?: "start" | "end" | "none",
} | {
  side?: "shift" | "none",
  align?: "shift" | "none",
  fallbackAxisSide?: "start" | "end" | "none",
};

type Rect = { x: number, y: number, width: number, height: number };

type BasePopoverPopupProps = ComponentProps<"div"> & {
  render?: RenderProp<"div", PopoverPopupState>,
  /** The side of the anchor the popup is placed on. It flips when there's no room. @default "bottom" */
  side?: PopoverSide,
  /** How the popup is aligned to that side. @default "center" */
  align?: PopoverAlign,
  /** The gap between the anchor and the popup, in pixels, or a function of the placement and sizes. */
  sideOffset?: number | PopoverOffsetFunction,
  /** Moves the popup along the anchor's side, in pixels, or a function of the placement and sizes. */
  alignOffset?: number | PopoverOffsetFunction,
  /**
   * The space kept between the popup and the edges of the viewport, in pixels.
   * @default 5
   */
  collisionPadding?: number | { top?: number, right?: number, bottom?: number, left?: number },
  /** The area the popup stays inside. @default "clipping-ancestors" */
  collisionBoundary?: "clipping-ancestors" | Element | Element[] | Rect,
  collisionAvoidance?: PopoverCollisionAvoidance,
  /** The element the popup is placed against. Defaults to the trigger. */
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
  renderPositioner?: RenderProp<"div", PopoverPositionerState>,
  /**
   * The element focused when the popover opens. By default, the first tabbable element inside the popup
   * (the popup itself when opened by touch).
   */
  initialFocus?: PopoverFocusTarget,
  /** The element focused when the popover closes. By default, the trigger. */
  finalFocus?: PopoverFocusTarget,
  /** Where the popup is portaled to. Defaults to `<body>`. */
  container?: HTMLElement | ShadowRoot | RefObject<HTMLElement | ShadowRoot | null> | null,
  /** Keeps the popup in the DOM while the popover is closed. */
  keepMounted?: boolean,
  /** Renders a backdrop behind the popup. It is a transparent full-screen layer until you style it. */
  backdrop?: boolean,
  /** Style or replace the backdrop. A `className` on the element wins over the kit's conflicting classes. */
  renderBackdrop?: RenderProp<"div", PopoverBackdropState>,
};

/**
 * The popover's popup, with its portal and positioner (and an optional backdrop).
 * Renders a `<div>` with `data-side`, `data-align`, `data-open` / `data-closed`, `data-instant` and transition attributes.
 */
const BasePopoverPopup = ({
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
}: BasePopoverPopupProps) => {
  const backdropElement = splitClassName(renderBackdrop);
  const positionerElement = splitClassName(renderPositioner);
  return (
    <Popover.Portal container={container} keepMounted={keepMounted}>
      {backdrop && (
        <Popover.Backdrop
          render={backdropElement.render}
          className={cn("fixed", "inset-0", backdropElement.className)}
        />
      )}
      <Popover.Positioner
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
        className={cn("z-50", positionerClassName, positionerElement.className)}
      >
        <Popover.Popup
          {...otherProps}
          className={cn("outline-hidden", popupTransitionClassNames, className)}
        />
      </Popover.Positioner>
    </Popover.Portal>
  );
};

export default BasePopoverPopup;
