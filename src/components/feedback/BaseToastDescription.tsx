"use client";
import { Toast } from "@base-ui/react/toast";
import type { ToastPartState } from "./BaseToastTitle";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

type BaseToastDescriptionProps = ComponentProps<"p"> & {
  render?: RenderProp<"p", ToastPartState>,
};

/**
 * The toast's message, which also describes the toast. Shows the toast's `description` unless it has children,
 * and renders nothing when both are empty. Renders a `<p>` with `data-type`.
 */
const BaseToastDescription = (props: BaseToastDescriptionProps) => <Toast.Description {...props} />;

export default BaseToastDescription;
