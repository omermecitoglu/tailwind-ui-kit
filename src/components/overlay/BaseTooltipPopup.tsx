"use client";
import { Tooltip } from "@base-ui/react/tooltip";
import { cn } from "cn";
import { splitClassName } from "../../utils/split-class-name";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps, RefObject } from "react";

export type TooltipSide = "top" | "bottom" | "left" | "right" | "inline-start" | "inline-end";

export type TooltipAlign = "start" | "center" | "end";

/**
 * Why the transition is skipped, also set as `data-instant`: `"delay"` when another tooltip was just open,
 * `"focus"` when opened by keyboard focus, `"dismiss"` when closed by Escape or a click. Empty otherwise.
 */
export type TooltipInstant = "delay" | "focus" | "dismiss" | undefined;

export type TooltipPopupState = {
  open: boolean,
  side: TooltipSide,
  align: TooltipAlign,
  instant: TooltipInstant,
};

export type TooltipPositionerState = {
  open: boolean,
  side: TooltipSide,
  align: TooltipAlign,
  /** Whether the anchor is scrolled out of view. */
  anchorHidden: boolean,
  instant: string | undefined,
};

/** Computes an offset from the popup's placement and the sizes of the anchor and the popup. */
export type TooltipOffsetFunction = (data: {
  side: TooltipSide,
  align: TooltipAlign,
  anchor: { width: number, height: number },
  positioner: { width: number, height: number },
}) => number;

/** How the popup avoids the edges of `collisionBoundary`. */
export type TooltipCollisionAvoidance = {
  side?: "flip" | "none",
  align?: "flip" | "shift" | "none",
  fallbackAxisSide?: "start" | "end" | "none",
} | {
  side?: "shift" | "none",
  align?: "shift" | "none",
  fallbackAxisSide?: "start" | "end" | "none",
};

type Rect = { x: number, y: number, width: number, height: number };

type BaseTooltipPopupProps = ComponentProps<"div"> & {
  render?: RenderProp<"div", TooltipPopupState>,
  /** The side of the anchor the popup is placed on. It flips when there's no room. @default "top" */
  side?: TooltipSide,
  /** How the popup is aligned to that side. @default "center" */
  align?: TooltipAlign,
  /** The gap between the anchor and the popup, in pixels, or a function of the placement and sizes. */
  sideOffset?: number | TooltipOffsetFunction,
  /** Moves the popup along the anchor's side, in pixels, or a function of the placement and sizes. */
  alignOffset?: number | TooltipOffsetFunction,
  /**
   * The space kept between the popup and the edges of the viewport, in pixels.
   * @default 5
   */
  collisionPadding?: number | { top?: number, right?: number, bottom?: number, left?: number },
  /** The area the popup stays inside. @default "clipping-ancestors" */
  collisionBoundary?: "clipping-ancestors" | Element | Element[] | Rect,
  collisionAvoidance?: TooltipCollisionAvoidance,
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
  renderPositioner?: RenderProp<"div", TooltipPositionerState>,
  /** Where the popup is portaled to. Defaults to `<body>`. */
  container?: HTMLElement | ShadowRoot | RefObject<HTMLElement | ShadowRoot | null> | null,
  /** Keeps the popup in the DOM while the tooltip is closed. */
  keepMounted?: boolean,
};

/**
 * The tooltip's popup, with its portal and positioner.
 * Renders a `<div>` with `data-side`, `data-align`, `data-open` / `data-closed`, `data-instant` and transition attributes.
 */
const BaseTooltipPopup = ({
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
  className,
  ...otherProps
}: BaseTooltipPopupProps) => {
  const positionerElement = splitClassName(renderPositioner);
  return (
    <Tooltip.Portal container={container} keepMounted={keepMounted}>
      <Tooltip.Positioner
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
        <Tooltip.Popup
          {...otherProps}
          className={cn(
            "origin-(--transform-origin)",
            "transition-[scale,opacity]",
            "duration-100",
            "ease-out",
            "data-ending-style:scale-95",
            "data-ending-style:opacity-0",
            "data-starting-style:scale-95",
            "data-starting-style:opacity-0",
            "data-instant:transition-none",
            className,
          )}
        />
      </Tooltip.Positioner>
    </Tooltip.Portal>
  );
};

export default BaseTooltipPopup;
