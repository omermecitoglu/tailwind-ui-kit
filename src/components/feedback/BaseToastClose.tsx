"use client";
import { Toast } from "@base-ui/react/toast";
import type { ToastPartState } from "./BaseToastTitle";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

type BaseToastCloseProps = ComponentProps<"button"> & {
  render?: RenderProp<"button", ToastPartState>,
  /** Set to `false` when `render` doesn't render a `<button>`. */
  nativeButton?: boolean,
};

/**
 * A button that closes the toast. Give it an `aria-label` when its content is an icon.
 * Renders a `<button>` with `data-type`.
 */
const BaseToastClose = (props: BaseToastCloseProps) => <Toast.Close {...props} />;

export default BaseToastClose;
