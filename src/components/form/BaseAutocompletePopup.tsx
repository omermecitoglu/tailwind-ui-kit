"use client";
import { Autocomplete } from "@base-ui/react/autocomplete";
import { cn } from "cn";
import { splitClassName } from "../../utils/split-class-name";
import type { AutocompleteAlign, AutocompleteInteractionType, AutocompleteSide } from "./autocompleteTypes";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps, ReactNode, RefObject } from "react";

export type AutocompletePopupState = {
  open: boolean,
  side: AutocompleteSide,
  align: AutocompleteAlign,
  /** Whether the input the popup is placed against is scrolled out of view. */
  anchorHidden: boolean,
  /** Whether no item matches. */
  empty: boolean,
};

export type AutocompletePositionerState = AutocompletePopupState;

export type AutocompleteArrowState = {
  open: boolean,
  side: AutocompleteSide,
  align: AutocompleteAlign,
  /** Whether the arrow can't point at the center of the input. */
  uncentered: boolean,
};

export type AutocompleteBackdropState = {
  open: boolean,
};

/**
 * - `true`: the default.
 * - `false`: don't move focus.
 * - a ref: focus that element.
 * - a function: return an element, `true` for the default, or `false` / `undefined` to not move focus.
 */
export type AutocompleteFocusTarget = boolean |
  RefObject<HTMLElement | null> |
  ((interactionType: AutocompleteInteractionType) => boolean | HTMLElement | null | void);

/** Computes an offset from the popup's placement and the sizes of the input and the popup. */
export type AutocompleteOffsetFunction = (data: {
  side: AutocompleteSide,
  align: AutocompleteAlign,
  anchor: { width: number, height: number },
  positioner: { width: number, height: number },
}) => number;

/** How the popup avoids the edges of `collisionBoundary`. */
export type AutocompleteCollisionAvoidance = {
  side?: "flip" | "none",
  align?: "flip" | "shift" | "none",
  fallbackAxisSide?: "start" | "end" | "none",
} | {
  side?: "shift" | "none",
  align?: "shift" | "none",
  fallbackAxisSide?: "start" | "end" | "none",
};

type Rect = { x: number, y: number, width: number, height: number };

type BaseAutocompletePopupProps = ComponentProps<"div"> & {
  render?: RenderProp<"div", AutocompletePopupState>,
  /** The element focused when the popup closes. */
  finalFocus?: AutocompleteFocusTarget,
  // Portal
  /** Where the popup is portaled to. Defaults to `<body>`. */
  container?: HTMLElement | ShadowRoot | RefObject<HTMLElement | ShadowRoot | null> | null,
  /** Keeps the popup in the DOM while it's closed. */
  keepMounted?: boolean,
  // Positioner
  /** The element the popup is placed against. Defaults to the input group, or the input. */
  anchor?: Element | RefObject<Element | null> | (() => Element | null) | null,
  /** @default "absolute" */
  positionMethod?: "absolute" | "fixed",
  /** @default "bottom" */
  side?: AutocompleteSide,
  /** Distance from the input in pixels. @default 0 */
  sideOffset?: number | AutocompleteOffsetFunction,
  /** @default "start" */
  align?: AutocompleteAlign,
  /** Shift along the side in pixels. @default 0 */
  alignOffset?: number | AutocompleteOffsetFunction,
  /** @default "clipping-ancestors" */
  collisionBoundary?: "clipping-ancestors" | Element | Element[] | Rect,
  /** Space kept from the boundary's edges, in pixels. @default 5 */
  collisionPadding?: number | { top?: number, right?: number, bottom?: number, left?: number },
  collisionAvoidance?: AutocompleteCollisionAvoidance,
  /** Keeps the popup in view while the input is scrolled out of view. */
  sticky?: boolean,
  /** Minimum distance between the arrow and the popup's corners, in pixels. @default 5 */
  arrowPadding?: number,
  /** Stops following the input when it moves (e.g. on scroll). */
  disableAnchorTracking?: boolean,
  /** Replaces the element that positions the popup. Give it e.g. a `z-index`. */
  renderPositioner?: RenderProp<"div", AutocompletePositionerState>,
  // Backdrop
  /** Renders a backdrop under the popup. Use it with `modal` on `BaseAutocomplete`. */
  backdrop?: boolean,
  /** A `className` on the element replaces the kit's conflicting classes. */
  renderBackdrop?: RenderProp<"div", AutocompleteBackdropState>,
  // Arrow
  /** The arrow's content (e.g. an `<svg>`). The arrow is rendered when this or `renderArrow` is given. */
  arrow?: ReactNode,
  renderArrow?: RenderProp<"div", AutocompleteArrowState>,
};

/**
 * The floating list container, with its portal, positioner and an optional backdrop and arrow.
 * As wide as the input by default, never taller than the space left in the viewport. Renders a `<div>`.
 */
const BaseAutocompletePopup = ({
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
}: BaseAutocompletePopupProps) => {
  const backdropElement = splitClassName(renderBackdrop);
  const positionerElement = splitClassName(renderPositioner);
  return (
    <Autocomplete.Portal container={container} keepMounted={keepMounted}>
      {backdrop && (
        <Autocomplete.Backdrop
          render={backdropElement.render}
          className={cn("fixed inset-0", backdropElement.className)}
        />
      )}
      <Autocomplete.Positioner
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
        render={positionerElement.render}
        className={cn("z-50", "outline-none", positionerElement.className)}
      >
        <Autocomplete.Popup
          {...otherProps}
          className={cn(
            "flex",
            "flex-col",
            "w-(--anchor-width)",
            "max-w-(--available-width)",
            "max-h-[min(var(--available-height),24rem)]",
            "origin-(--transform-origin)",
            "outline-hidden",
            "transition-[opacity,scale]",
            "duration-150",
            "data-ending-style:scale-95",
            "data-ending-style:opacity-0",
            "data-starting-style:scale-95",
            "data-starting-style:opacity-0",
            "motion-reduce:transition-none",
            className,
          )}
        >
          {(typeof arrow !== "undefined" || renderArrow) && (
            <Autocomplete.Arrow render={renderArrow}>{arrow}</Autocomplete.Arrow>
          )}
          {children}
        </Autocomplete.Popup>
      </Autocomplete.Positioner>
    </Autocomplete.Portal>
  );
};

export default BaseAutocompletePopup;
