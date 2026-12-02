"use client";
import { Toast } from "@base-ui/react/toast";
import { cn } from "cn";
import { type ComponentProps, Fragment, type ReactNode, type RefObject } from "react";
import useToast from "./useToast";
import type { ToastObject } from "./toastTypes";
import type { RenderProp } from "../../utils/render";

export type ToastViewportState = {
  /** Whether the stack is expanded (hovered or focused). */
  expanded: boolean,
};

type BaseToastViewportProps<Data extends object> = Omit<ComponentProps<"div">, "children"> & {
  render?: RenderProp<"div", ToastViewportState>,
  /** Where the viewport is portaled to. Defaults to `<body>`. */
  container?: HTMLElement | ShadowRoot | RefObject<HTMLElement | ShadowRoot | null> | null,
  /** Renders one toast, usually a `BaseToast`. Called for every toast of the provider. */
  children: (toast: ToastObject<Data>) => ReactNode,
};

/**
 * The region the toasts are shown in, with its portal. Put it once inside `ToastProvider`.
 * Renders a `<div>` fixed to the bottom right corner (move it with `className`) with `data-expanded`.
 * F6 moves focus into it.
 */
const BaseToastViewport = <Data extends object = object>({
  container,
  children,
  className,
  ...otherProps
}: BaseToastViewportProps<Data>) => {
  const { toasts } = useToast<Data>();
  return (
    <Toast.Portal container={container}>
      <Toast.Viewport
        {...otherProps}
        className={cn(
          "fixed",
          "right-4",
          "bottom-4",
          // Above dialogs and drawers (`z-50`), so a toast shown from a modal isn't covered by its backdrop
          "z-60",
          "w-80",
          "max-w-[calc(100vw-2rem)]",
          "outline-hidden",
          className,
        )}
      >
        {toasts.map(toast => <Fragment key={toast.id}>{children(toast)}</Fragment>)}
      </Toast.Viewport>
    </Toast.Portal>
  );
};

export default BaseToastViewport;
