"use client";
import { Toast } from "@base-ui/react/toast";
import type { ToastPartState } from "./BaseToastTitle";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

type BaseToastActionProps = ComponentProps<"button"> & {
  render?: RenderProp<"button", ToastPartState>,
  /** Set to `false` when `render` doesn't render a `<button>`. */
  nativeButton?: boolean,
};

/**
 * A button for the toast's action. The toast's `actionProps` are merged into it, and it renders nothing without children.
 * Renders a `<button>` with `data-type`.
 */
const BaseToastAction = (props: BaseToastActionProps) => <Toast.Action {...props} />;

export default BaseToastAction;
