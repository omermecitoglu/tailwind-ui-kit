"use client";
import { ContextMenu } from "@base-ui/react/context-menu";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

export type ContextMenuTriggerState = {
  /** Whether the context menu is open. */
  open: boolean,
};

type BaseContextMenuTriggerProps = ComponentProps<"div"> & {
  render?: RenderProp<"div", ContextMenuTriggerState>,
};

/**
 * The area that opens the context menu on right click or long press.
 * Renders a `<div>`, with `data-popup-open` while its menu is open.
 */
const BaseContextMenuTrigger = (props: BaseContextMenuTriggerProps) => (
  <ContextMenu.Trigger {...props} />
);

export default BaseContextMenuTrigger;
