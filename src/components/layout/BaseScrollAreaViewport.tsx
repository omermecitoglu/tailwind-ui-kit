"use client";
import { ScrollArea } from "@base-ui/react/scroll-area";
import { cn } from "cn";
import type { ScrollAreaState } from "./BaseScrollAreaRoot";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

type BaseScrollAreaViewportProps = ComponentProps<"div"> & {
  render?: RenderProp<"div", ScrollAreaState>,
};

/**
 * The element that actually scrolls. Its native scrollbars are hidden.
 * It fills the root, and shrinks to the root's maximum height. Renders a `<div>`.
 */
const BaseScrollAreaViewport = ({ className, ...otherProps }: BaseScrollAreaViewportProps) => (
  <ScrollArea.Viewport
    {...otherProps}
    className={cn("min-h-0 w-full flex-auto overscroll-contain", className)}
  />
);

export default BaseScrollAreaViewport;
