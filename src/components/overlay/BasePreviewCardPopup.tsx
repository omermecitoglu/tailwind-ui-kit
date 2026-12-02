"use client";
import { PreviewCard } from "@base-ui/react/preview-card";
import { cn } from "cn";
import { splitClassName } from "../../utils/split-class-name";
import { popupTransitionClassNames } from "./popupStyles";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps, RefObject } from "react";

export type PreviewCardSide = "top" | "bottom" | "left" | "right" | "inline-start" | "inline-end";

export type PreviewCardAlign = "start" | "center" | "end";

/**
 * Why the transition is skipped, also set as `data-instant`: `"dismiss"` when closed by Escape or an outside click,
 * `"focus"` when opened or closed by keyboard focus. Empty otherwise.
 */
export type PreviewCardInstant = "dismiss" | "focus" | undefined;

export type PreviewCardPopupState = {
  open: boolean,
  side: PreviewCardSide,
  align: PreviewCardAlign,
  instant: PreviewCardInstant,
};

export type PreviewCardPositionerState = {
  open: boolean,
  side: PreviewCardSide,
  align: PreviewCardAlign,
  /** Whether the anchor is scrolled out of view. */
  anchorHidden: boolean,
  instant: PreviewCardInstant,
};

export type PreviewCardBackdropState = {
  open: boolean,
};

/** Computes an offset from the popup's placement and the sizes of the anchor and the popup. */
export type PreviewCardOffsetFunction = (data: {
  side: PreviewCardSide,
  align: PreviewCardAlign,
  anchor: { width: number, height: number },
  positioner: { width: number, height: number },
}) => number;

/** How the popup avoids the edges of `collisionBoundary`. */
export type PreviewCardCollisionAvoidance = {
  side?: "flip" | "none",
  align?: "flip" | "shift" | "none",
  fallbackAxisSide?: "start" | "end" | "none",
} | {
  side?: "shift" | "none",
  align?: "shift" | "none",
  fallbackAxisSide?: "start" | "end" | "none",
};

type Rect = { x: number, y: number, width: number, height: number };

type BasePreviewCardPopupProps = ComponentProps<"div"> & {
  render?: RenderProp<"div", PreviewCardPopupState>,
  /** The side of the anchor the popup is placed on. It flips when there's no room. @default "bottom" */
  side?: PreviewCardSide,
  /** How the popup is aligned to that side. @default "center" */
  align?: PreviewCardAlign,
  /** The gap between the anchor and the popup, in pixels, or a function of the placement and sizes. */
  sideOffset?: number | PreviewCardOffsetFunction,
  /** Moves the popup along the anchor's side, in pixels, or a function of the placement and sizes. */
  alignOffset?: number | PreviewCardOffsetFunction,
  /**
   * The space kept between the popup and the edges of the viewport, in pixels.
   * @default 5
   */
  collisionPadding?: number | { top?: number, right?: number, bottom?: number, left?: number },
  /** The area the popup stays inside. @default "clipping-ancestors" */
  collisionBoundary?: "clipping-ancestors" | Element | Element[] | Rect,
  collisionAvoidance?: PreviewCardCollisionAvoidance,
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
  renderPositioner?: RenderProp<"div", PreviewCardPositionerState>,
  /** Where the popup is portaled to. Defaults to `<body>`. */
  container?: HTMLElement | ShadowRoot | RefObject<HTMLElement | ShadowRoot | null> | null,
  /** Keeps the popup in the DOM while the preview card is closed. */
  keepMounted?: boolean,
  /** Renders a backdrop behind the popup. It is a transparent full-screen layer until you style it. */
  backdrop?: boolean,
  /** Style or replace the backdrop. A `className` on the element wins over the kit's conflicting classes. */
  renderBackdrop?: RenderProp<"div", PreviewCardBackdropState>,
};

/**
 * The preview card's popup, with its portal and positioner (and an optional backdrop).
 * Renders a `<div>` with `data-side`, `data-align`, `data-open` / `data-closed`, `data-instant` and transition attributes.
 */
const BasePreviewCardPopup = ({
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
}: BasePreviewCardPopupProps) => {
  const backdropElement = splitClassName(renderBackdrop);
  const positionerElement = splitClassName(renderPositioner);
  return (
    <PreviewCard.Portal container={container} keepMounted={keepMounted}>
      {backdrop && (
        <PreviewCard.Backdrop
          render={backdropElement.render}
          className={cn("fixed", "inset-0", backdropElement.className)}
        />
      )}
      <PreviewCard.Positioner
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
        <PreviewCard.Popup
          {...otherProps}
          className={cn("outline-hidden", popupTransitionClassNames, className)}
        />
      </PreviewCard.Positioner>
    </PreviewCard.Portal>
  );
};

export default BasePreviewCardPopup;
