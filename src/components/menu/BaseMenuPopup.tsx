"use client";
import { Menu } from "@base-ui/react/menu";
import { cn } from "cn";
import { type ComponentProps, type RefObject, cloneElement, isValidElement } from "react";
import type { RenderProp } from "../../utils/render";

export type MenuSide = "top" | "bottom" | "left" | "right" | "inline-start" | "inline-end";

export type MenuAlign = "start" | "center" | "end";

export type MenuPopupState = {
  open: boolean,
  side: MenuSide,
  align: MenuAlign,
  /** Whether the popup belongs to a submenu. */
  nested: boolean,
};

export type MenuPositionerState = MenuPopupState & {
  /** Whether the anchor is scrolled out of view. */
  anchorHidden: boolean,
};

export type MenuBackdropState = {
  open: boolean,
};

/** How the menu was closed. Empty when it's unknown. */
export type MenuInteractionType = "mouse" | "touch" | "pen" | "keyboard" | "";

/**
 * - `true`: the default (the trigger, or the element focused before the menu opened).
 * - `false`: don't move focus.
 * - a ref: focus that element.
 * - a function: return an element, `true` / `null` for the default, or `false` / `undefined` to not move focus.
 */
export type MenuFocusTarget = boolean |
  RefObject<HTMLElement | null> |
  ((interactionType: MenuInteractionType) => boolean | HTMLElement | null | void);

type BaseMenuPopupProps = ComponentProps<"div"> & {
  render?: RenderProp<"div", MenuPopupState>,
  /** The side of the anchor the popup is placed on. It flips when there's no room. Submenus default to `"inline-end"`. */
  side?: MenuSide,
  /** How the popup is aligned to that side. Submenus default to `"start"`. */
  align?: MenuAlign,
  /** The gap between the anchor and the popup, in pixels. */
  sideOffset?: number,
  /** Moves the popup along the anchor's side, in pixels. */
  alignOffset?: number,
  /**
   * The space kept between the popup and the edges of the viewport, in pixels.
   * @default 5
   */
  collisionPadding?: number,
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
  renderPositioner?: RenderProp<"div", MenuPositionerState>,
  /** The element focused when the menu closes. */
  finalFocus?: MenuFocusTarget,
  /** Where the popup is portaled to. Defaults to `<body>`. */
  container?: HTMLElement | ShadowRoot | RefObject<HTMLElement | ShadowRoot | null> | null,
  /** Keeps the popup in the DOM while the menu is closed. */
  keepMounted?: boolean,
  /** Renders a backdrop behind the popup. It is a transparent full-screen layer until you style it. */
  backdrop?: boolean,
  /** Style or replace the backdrop. A `className` on the element wins over the kit's conflicting classes. */
  renderBackdrop?: RenderProp<"div", MenuBackdropState>,
};

/**
 * Base UI only joins the `className` of a `render` element with the part's own, so conflicting
 * Tailwind classes would win by their order in the CSS. Moves it into `cn` instead, last so it wins (#14).
 */
function splitClassName<State>(render: RenderProp<"div", State> | undefined) {
  if (!isValidElement<{ className?: string }>(render) || !render.props.className) return { render, className: undefined };
  return { render: cloneElement(render, { className: undefined }), className: render.props.className };
}

/**
 * The menu's popup, with its portal and positioner (and an optional backdrop).
 * Renders a `<div>` with `data-side`, `data-align`, `data-open` / `data-closed` and transition attributes.
 */
const BaseMenuPopup = ({
  side,
  align,
  sideOffset,
  alignOffset,
  collisionPadding,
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
}: BaseMenuPopupProps) => {
  const backdropElement = splitClassName(renderBackdrop);
  const positionerElement = splitClassName(renderPositioner);
  return (
    <Menu.Portal container={container} keepMounted={keepMounted}>
      {backdrop && (
        <Menu.Backdrop
          render={backdropElement.render}
          className={cn("fixed", "inset-0", backdropElement.className)}
        />
      )}
      <Menu.Positioner
        side={side}
        align={align}
        sideOffset={sideOffset}
        alignOffset={alignOffset}
        collisionPadding={collisionPadding}
        sticky={sticky}
        positionMethod={positionMethod}
        render={positionerElement.render}
        className={cn("z-50", "outline-hidden", positionerClassName, positionerElement.className)}
      >
        <Menu.Popup
          {...otherProps}
          className={cn(
            "max-h-(--available-height)",
            "min-w-32",
            "origin-(--transform-origin)",
            "overflow-y-auto",
            "py-1",
            "outline-hidden",
            "transition-[scale,opacity]",
            "duration-100",
            "ease-out",
            "data-ending-style:scale-95",
            "data-ending-style:opacity-0",
            "data-starting-style:scale-95",
            "data-starting-style:opacity-0",
            className,
          )}
        />
      </Menu.Positioner>
    </Menu.Portal>
  );
};

export default BaseMenuPopup;
