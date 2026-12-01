"use client";
import { Toast } from "@base-ui/react/toast";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

/** The state of the toast's title, description, action and close button. */
export type ToastPartState = {
  type: string | undefined,
};

type BaseToastTitleProps = ComponentProps<"h2"> & {
  render?: RenderProp<"h2", ToastPartState>,
};

/**
 * The toast's heading, which also names the toast. Shows the toast's `title` unless it has children,
 * and renders nothing when both are empty. Renders an `<h2>` with `data-type`.
 */
const BaseToastTitle = (props: BaseToastTitleProps) => <Toast.Title {...props} />;

export default BaseToastTitle;
