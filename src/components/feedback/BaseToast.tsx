"use client";
import { Toast } from "@base-ui/react/toast";
import { cn } from "cn";
import { splitClassName } from "../../utils/split-class-name";
import ToastProvider from "../providers/ToastProvider";
import BaseToastAction from "./BaseToastAction";
import BaseToastArrow from "./BaseToastArrow";
import BaseToastClose from "./BaseToastClose";
import BaseToastContent from "./BaseToastContent";
import BaseToastDescription from "./BaseToastDescription";
import BaseToastTitle from "./BaseToastTitle";
import BaseToastViewport from "./BaseToastViewport";
import { anchoredToastClassName, stackedToastClassName } from "./toastStyles";
import type { ToastAlign, ToastObject, ToastSide, ToastSwipeDirection } from "./toastTypes";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

export type ToastState = {
  /** `"starting"` while it enters, `"ending"` while it leaves. */
  transitionStatus: "starting" | "ending" | "idle" | undefined,
  /** Whether the viewport's stack is expanded (hovered or focused). */
  expanded: boolean,
  /** Whether it is hidden because more than `limit` toasts are shown. */
  limited: boolean,
  type: string | undefined,
  swiping: boolean,
  swipeDirection: ToastSwipeDirection | undefined,
};

export type ToastPositionerState = {
  side: ToastSide,
  align: ToastAlign,
  /** Whether the anchor is scrolled out of view. */
  anchorHidden: boolean,
};

type BaseToastProps = ComponentProps<"div"> & {
  /** The toast to show, from `BaseToast.Viewport`'s children function (or `useToast().toasts`). */
  toast: ToastObject<object>,
  render?: RenderProp<"div", ToastState>,
  /**
   * The directions it can be swiped to close it. Anchored toasts can't be swiped.
   * @default ["down", "right"]
   */
  swipeDirection?: ToastSwipeDirection | ToastSwipeDirection[],
  /** Classes for the positioner, the `<div>` that places an anchored toast. */
  positionerClassName?: string,
  /** Style or replace an anchored toast's positioner. A `className` on the element wins over the kit's conflicting classes. */
  renderPositioner?: RenderProp<"div", ToastPositionerState>,
};

type BaseUIToast = ComponentProps<typeof Toast.Root>["toast"];

/**
 * One toast. Renders a `<div>` (`role="dialog"`, or `"alertdialog"` for `priority: "high"`)
 * with `data-type`, `data-expanded`, `data-limited`, `data-swiping`, `data-swipe-direction` and transition attributes.
 * In the viewport, toasts stack; a toast with `positionerProps.anchor` is placed against its anchor instead.
 */
const BaseToast = ({
  toast,
  swipeDirection,
  positionerClassName,
  renderPositioner,
  className,
  ...otherProps
}: BaseToastProps) => {
  const baseUIToast = toast as BaseUIToast;
  const anchored = toast.positionerProps?.anchor !== undefined;
  const root = (
    <Toast.Root
      {...otherProps}
      toast={baseUIToast}
      swipeDirection={swipeDirection}
      className={cn(anchored ? anchoredToastClassName : stackedToastClassName, className)}
    />
  );
  if (!anchored) return root;
  const positionerElement = splitClassName(renderPositioner);
  return (
    <Toast.Positioner
      toast={baseUIToast}
      render={positionerElement.render}
      className={cn("z-50", positionerClassName, positionerElement.className)}
    >
      {root}
    </Toast.Positioner>
  );
};

export default Object.assign(BaseToast, {
  Provider: ToastProvider,
  Viewport: BaseToastViewport,
  Content: BaseToastContent,
  Title: BaseToastTitle,
  Description: BaseToastDescription,
  Action: BaseToastAction,
  Close: BaseToastClose,
  Arrow: BaseToastArrow,
});
