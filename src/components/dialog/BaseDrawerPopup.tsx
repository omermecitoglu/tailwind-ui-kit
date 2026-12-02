"use client";
import { Drawer } from "@base-ui/react/drawer";
import { cn } from "cn";
import { type ComponentProps, type RefObject, useContext } from "react";
import { splitClassName } from "../../utils/split-class-name";
import { backdropClassNames } from "./dialogStyles";
import { type DrawerSwipeDirection, DrawerSwipeDirectionContext } from "./drawerContext";
import type { DialogBackdropState, DialogFocusTarget } from "./BaseDialogPopup";
import type { RenderProp } from "../../utils/render";

export type DrawerPopupState = {
  open: boolean,
  /** Whether the drawer is inside another drawer. */
  nested: boolean,
  /** Whether the drawer rests at its full-height snap point (`1`). */
  expanded: boolean,
  /** Whether a drawer inside this one is open. */
  nestedDrawerOpen: boolean,
  /** Whether a drawer inside this one is being swiped. */
  nestedDrawerSwiping: boolean,
  /** The swipe direction that dismisses the drawer. */
  swipeDirection: DrawerSwipeDirection,
  /** Whether the drawer is being swiped. */
  swiping: boolean,
};

export type DrawerBackdropState = DialogBackdropState;

export type DrawerViewportState = {
  open: boolean,
  /** Whether the drawer is inside another drawer. */
  nested: boolean,
};

type BaseDrawerPopupProps = ComponentProps<"div"> & {
  /** The width of a `left` / `right` drawer: `xs` 288px, `sm` 320px, `md` 384px, `lg` 512px. `up` / `down` span the width. */
  size?: "lg" | "md" | "sm" | "xs",
  render?: RenderProp<"div", DrawerPopupState>,
  /** The element focused when the drawer opens. Defaults to the popup itself. */
  initialFocus?: DialogFocusTarget,
  /** The element focused when the drawer closes. */
  finalFocus?: DialogFocusTarget,
  /** Where the popup is portaled to. Defaults to `<body>`. */
  container?: HTMLElement | ShadowRoot | RefObject<HTMLElement | ShadowRoot | null> | null,
  /** Keeps the popup in the DOM while the drawer is closed. */
  keepMounted?: boolean,
  /** Set to `false` to render no backdrop. Nested drawers render none either way. */
  backdrop?: boolean,
  /** A `className` on the element replaces the kit's conflicting classes (e.g. `opacity-50`). */
  renderBackdrop?: RenderProp<"div", DrawerBackdropState>,
  /** The full-screen element that places the popup against its edge and handles the swipes. */
  renderViewport?: RenderProp<"div", DrawerViewportState>,
  /**
   * Keeps focused fields above the on-screen keyboard on mobile, and sets `--drawer-keyboard-inset`
   * on the viewport. For bottom drawers with form fields.
   */
  virtualKeyboard?: boolean,
};

const sizes = {
  xs: "w-72",
  sm: "w-80",
  md: "w-96",
  lg: "w-lg",
};

const viewportEdges = {
  down: ["items-end", "justify-center"],
  up: ["items-start", "justify-center"],
  left: ["items-stretch", "justify-start"],
  right: ["items-stretch", "justify-end"],
};

// `--drawer-snap-point-offset` is `0px` without snap points. While swiping, Base UI sets `transform` inline
const popupEdges = {
  down: [
    "w-full",
    "max-h-[calc(100dvh-3rem)]",
    "[transform:translateY(calc(var(--drawer-snap-point-offset)_+_var(--drawer-swipe-movement-y)))]",
    "data-starting-style:[transform:translateY(100%)]",
    "data-ending-style:[transform:translateY(100%)]",
  ],
  up: [
    "w-full",
    "max-h-[calc(100dvh-3rem)]",
    "[transform:translateY(calc(var(--drawer-snap-point-offset)_+_var(--drawer-swipe-movement-y)))]",
    "data-starting-style:[transform:translateY(-100%)]",
    "data-ending-style:[transform:translateY(-100%)]",
  ],
  left: [
    "h-full",
    "max-w-[calc(100vw-3rem)]",
    "[transform:translateX(var(--drawer-swipe-movement-x))]",
    "data-starting-style:[transform:translateX(-100%)]",
    "data-ending-style:[transform:translateX(-100%)]",
  ],
  right: [
    "h-full",
    "max-w-[calc(100vw-3rem)]",
    "[transform:translateX(var(--drawer-swipe-movement-x))]",
    "data-starting-style:[transform:translateX(100%)]",
    "data-ending-style:[transform:translateX(100%)]",
  ],
};

const isSide = (direction: DrawerSwipeDirection) => direction === "left" || direction === "right";

/**
 * The drawer's panel, with its portal, backdrop and viewport. It sits against the edge of
 * `BaseDrawer`'s `swipeDirection`, slides in from it, and follows swipes. Renders a `<div>`.
 */
const BaseDrawerPopup = ({
  size = "md",
  container,
  keepMounted,
  backdrop = true,
  renderBackdrop,
  renderViewport,
  virtualKeyboard = false,
  className,
  ...otherProps
}: BaseDrawerPopupProps) => {
  const direction = useContext(DrawerSwipeDirectionContext);
  const backdropElement = splitClassName(renderBackdrop);
  const viewportElement = splitClassName(renderViewport);
  const viewport = (
    <Drawer.Viewport
      render={viewportElement.render}
      className={cn(
        "pointer-events-none",
        "fixed",
        "inset-0",
        "z-50",
        "flex",
        viewportEdges[direction],
        viewportElement.className,
      )}
    >
      <Drawer.Popup
        {...otherProps}
        className={cn(
          "pointer-events-auto",
          "relative",
          "overflow-y-auto",
          "overscroll-contain",
          isSide(direction) && sizes[size],
          popupEdges[direction],
          "transition-transform",
          "duration-450",
          "ease-[cubic-bezier(0.32,0.72,0,1)]",
          "data-ending-style:duration-[calc(var(--drawer-swipe-strength)*400ms)]",
          "data-swiping:select-none",
          "data-nested-drawer-open:after:absolute",
          "data-nested-drawer-open:after:inset-0",
          "data-nested-drawer-open:after:rounded-[inherit]",
          "data-nested-drawer-open:after:bg-black/5",
          "motion-reduce:transition-none",
          className,
        )}
      />
    </Drawer.Viewport>
  );
  return (
    <Drawer.Portal container={container} keepMounted={keepMounted}>
      {backdrop && (
        <Drawer.Backdrop
          render={backdropElement.render}
          className={cn(
            backdropClassNames,
            // Fades out as the drawer is swiped away
            "opacity-[calc(0.2*(1-var(--drawer-swipe-progress)))]",
            "dark:opacity-[calc(0.7*(1-var(--drawer-swipe-progress)))]",
            "duration-450",
            "ease-[cubic-bezier(0.32,0.72,0,1)]",
            "data-ending-style:duration-[calc(var(--drawer-swipe-strength)*400ms)]",
            "data-swiping:duration-0",
            backdropElement.className,
          )}
        />
      )}
      {virtualKeyboard ? <Drawer.VirtualKeyboardProvider>{viewport}</Drawer.VirtualKeyboardProvider> : viewport}
    </Drawer.Portal>
  );
};

export default BaseDrawerPopup;
