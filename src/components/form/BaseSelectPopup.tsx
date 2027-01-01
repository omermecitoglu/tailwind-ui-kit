"use client";
import { Select } from "@base-ui/react/select";
import { cn } from "cn";
import { splitClassName } from "../../utils/split-class-name";
import type {
  AutocompleteCollisionAvoidance,
  AutocompleteFocusTarget,
  AutocompleteOffsetFunction,
} from "./BaseAutocompletePopup";
import type { SelectAlign, SelectSide } from "./selectTypes";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps, ReactNode, RefObject } from "react";

export type SelectPopupState = {
  open: boolean,
  /** `"none"` while the popup is placed over the trigger (`alignItemWithTrigger`). */
  side: SelectSide | "none",
  align: SelectAlign,
};

export type SelectPositionerState = SelectPopupState & {
  /** Whether the trigger the popup is placed against is scrolled out of view. */
  anchorHidden: boolean,
};

export type SelectArrowState = SelectPopupState & {
  /** Whether the arrow can't point at the center of the trigger. */
  uncentered: boolean,
};

export type SelectBackdropState = {
  open: boolean,
};

/** The element focused when the popup closes. See `AutocompleteFocusTarget`. */
export type SelectFocusTarget = AutocompleteFocusTarget;

/** Computes an offset from the popup's placement and the sizes of the trigger and the popup. */
export type SelectOffsetFunction = AutocompleteOffsetFunction;

/** How the popup avoids the edges of `collisionBoundary`. */
export type SelectCollisionAvoidance = AutocompleteCollisionAvoidance;

type Rect = { x: number, y: number, width: number, height: number };

type BaseSelectPopupProps = ComponentProps<"div"> & {
  render?: RenderProp<"div", SelectPopupState>,
  /** The element focused when the popup closes. Defaults to the trigger. */
  finalFocus?: SelectFocusTarget,
  // Portal
  /** Where the popup is portaled to. Defaults to `<body>`. */
  container?: HTMLElement | ShadowRoot | RefObject<HTMLElement | ShadowRoot | null> | null,
  // Positioner
  /**
   * Places the popup over the trigger, with the selected item on top of the value, like a native `<select>`.
   * The popup then has `data-side="none"`, and `side`, `align` and their offsets don't apply.
   * Touch input and too little space fall back to a regular placement. Set to `false` to always place it beside the trigger.
   * @default true
   */
  alignItemWithTrigger?: boolean,
  /** The element the popup is placed against. Defaults to the trigger. */
  anchor?: Element | RefObject<Element | null> | (() => Element | null) | null,
  /** @default "absolute" */
  positionMethod?: "absolute" | "fixed",
  /** @default "bottom" */
  side?: SelectSide,
  /** Distance from the trigger in pixels. @default 0 */
  sideOffset?: number | SelectOffsetFunction,
  /** @default "center" */
  align?: SelectAlign,
  /** Shift along the side in pixels. @default 0 */
  alignOffset?: number | SelectOffsetFunction,
  /** @default "clipping-ancestors" */
  collisionBoundary?: "clipping-ancestors" | Element | Element[] | Rect,
  /** Space kept from the boundary's edges, in pixels. @default 5 */
  collisionPadding?: number | { top?: number, right?: number, bottom?: number, left?: number },
  collisionAvoidance?: SelectCollisionAvoidance,
  /** Keeps the popup in view while the trigger is scrolled out of view. */
  sticky?: boolean,
  /** Minimum distance between the arrow and the popup's corners, in pixels. @default 5 */
  arrowPadding?: number,
  /** Stops following the trigger when it moves (e.g. on scroll). */
  disableAnchorTracking?: boolean,
  /** Replaces the element that positions the popup. Give it e.g. a `z-index`. */
  renderPositioner?: RenderProp<"div", SelectPositionerState>,
  // Backdrop
  /** Renders a backdrop under the popup. */
  backdrop?: boolean,
  /** A `className` on the element replaces the kit's conflicting classes. */
  renderBackdrop?: RenderProp<"div", SelectBackdropState>,
  // Arrow
  /** The arrow's content (e.g. an `<svg>`). The arrow is rendered when this or `renderArrow` is given. */
  arrow?: ReactNode,
  renderArrow?: RenderProp<"div", SelectArrowState>,
};

/**
 * The floating container of the list, with its portal, positioner and an optional backdrop and arrow.
 * At least as wide as the trigger. Renders a `<div>`.
 */
const BaseSelectPopup = ({
  container,
  alignItemWithTrigger,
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
}: BaseSelectPopupProps) => {
  const backdropElement = splitClassName(renderBackdrop);
  const positionerElement = splitClassName(renderPositioner);
  return (
    <Select.Portal container={container}>
      {backdrop && (
        <Select.Backdrop
          render={backdropElement.render}
          className={cn("fixed inset-0", backdropElement.className)}
        />
      )}
      <Select.Positioner
        alignItemWithTrigger={alignItemWithTrigger}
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
        className={cn("z-50", "outline-none", "select-none", positionerElement.className)}
      >
        <Select.Popup
          {...otherProps}
          className={cn(
            "relative",
            "min-w-(--anchor-width)",
            "max-w-(--available-width)",
            "origin-(--transform-origin)",
            "outline-hidden",
            "transition-[opacity,scale]",
            "duration-150",
            "data-ending-style:scale-95",
            "data-ending-style:opacity-0",
            "data-starting-style:scale-95",
            "data-starting-style:opacity-0",
            // Over the trigger, the popup opens in place: scaling it would misplace the selected item
            "data-[side=none]:data-starting-style:scale-100",
            "data-[side=none]:data-starting-style:opacity-100",
            "data-[side=none]:data-starting-style:transition-none",
            "motion-reduce:transition-none",
            className,
          )}
        >
          {(typeof arrow !== "undefined" || renderArrow) && (
            <Select.Arrow render={renderArrow}>{arrow}</Select.Arrow>
          )}
          {children}
        </Select.Popup>
      </Select.Positioner>
    </Select.Portal>
  );
};

export default BaseSelectPopup;
