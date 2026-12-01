"use client";
import { Dialog } from "@base-ui/react/dialog";
import { cn } from "cn";
import { type ComponentProps, type RefObject, cloneElement, isValidElement } from "react";
import type { RenderProp } from "../../utils/render";

export type DialogPopupState = {
  open: boolean,
  /** Whether the dialog is inside another dialog. */
  nested: boolean,
  /** Whether a dialog inside this one is open. */
  nestedDialogOpen: boolean,
};

export type DialogBackdropState = {
  open: boolean,
};

/** How the dialog was opened or closed. Empty when it's unknown (e.g. opened from code). */
export type DialogInteractionType = "mouse" | "touch" | "pen" | "keyboard" | "";

/**
 * - `true`: the default (the first tabbable element when opening, the trigger when closing).
 * - `false`: don't move focus.
 * - a ref: focus that element.
 * - a function: return an element, `true` / `null` for the default, or `false` / `undefined` to not move focus.
 */
export type DialogFocusTarget = boolean |
  RefObject<HTMLElement | null> |
  ((interactionType: DialogInteractionType) => boolean | HTMLElement | null | void);

type BaseDialogPopupProps = ComponentProps<"div"> & {
  /** The popup's width: `xs` 288px, `sm` 320px, `md` 384px, `lg` 512px. Never wider than the viewport. */
  size?: "lg" | "md" | "sm" | "xs",
  render?: RenderProp<"div", DialogPopupState>,
  /** The element focused when the dialog opens. */
  initialFocus?: DialogFocusTarget,
  /** The element focused when the dialog closes. */
  finalFocus?: DialogFocusTarget,
  /** Where the popup is portaled to. Defaults to `<body>`. */
  container?: HTMLElement | ShadowRoot | RefObject<HTMLElement | ShadowRoot | null> | null,
  /** Keeps the popup in the DOM while the dialog is closed. */
  keepMounted?: boolean,
  /** Set to `false` to render no backdrop. Nested dialogs render none either way. */
  backdrop?: boolean,
  /** A `className` on the element replaces the kit's conflicting classes (e.g. `opacity-50`). */
  renderBackdrop?: RenderProp<"div", DialogBackdropState>,
};

const sizes = {
  xs: "w-72",
  sm: "w-80",
  md: "w-96",
  lg: "w-lg",
};

/**
 * Base UI only joins the `className` of a `render` element with the part's own, so conflicting
 * Tailwind classes would win by their order in the CSS. Moves it into `cn` instead, last so it wins (#14).
 */
function splitClassName(render: RenderProp<"div", DialogBackdropState> | undefined) {
  if (!isValidElement<{ className?: string }>(render) || !render.props.className) return { render, className: undefined };
  return { render: cloneElement(render, { className: undefined }), className: render.props.className };
}

/** The dialog's window, with its portal and backdrop. Renders a `<div>`. */
const BaseDialogPopup = ({
  size = "md",
  container,
  keepMounted,
  backdrop = true,
  renderBackdrop,
  className,
  ...otherProps
}: BaseDialogPopupProps) => {
  const backdropElement = splitClassName(renderBackdrop);
  return (
    <Dialog.Portal container={container} keepMounted={keepMounted}>
      {backdrop && (
        <Dialog.Backdrop
          render={backdropElement.render}
          className={cn(
            "fixed",
            "inset-0",
            "min-h-dvh",
            "bg-black",
            "opacity-20",
            "transition-all",
            "duration-150",
            "data-ending-style:opacity-0",
            "data-starting-style:opacity-0",
            "dark:opacity-70",
            "supports-[-webkit-touch-callout:none]:absolute",
            backdropElement.className,
          )}
        />
      )}
      <Dialog.Popup
        {...otherProps}
        className={cn(
          "fixed",
          "top-[calc(50%+1.25rem*var(--nested-dialogs))]",
          "left-1/2",
          "-mt-8",
          sizes[size],
          "max-w-[calc(100vw-3rem)]",
          "-translate-x-1/2",
          "-translate-y-1/2",
          "scale-[calc(1-0.1*var(--nested-dialogs))]",
          "transition-all",
          "duration-150",
          "data-ending-style:scale-90",
          "data-ending-style:opacity-0",
          "data-nested-dialog-open:after:absolute",
          "data-nested-dialog-open:after:inset-0",
          "data-nested-dialog-open:after:rounded-[inherit]",
          "data-nested-dialog-open:after:bg-black/5",
          "data-starting-style:scale-90",
          "data-starting-style:opacity-0",
          className,
        )}
      />
    </Dialog.Portal>
  );
};

export default BaseDialogPopup;
