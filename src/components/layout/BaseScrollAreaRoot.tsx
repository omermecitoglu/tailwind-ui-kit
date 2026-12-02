"use client";
import { ScrollArea } from "@base-ui/react/scroll-area";
import { cn } from "cn";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

export type ScrollAreaState = {
  /** The user is scrolling. */
  scrolling: boolean,
  /** The content is wider than the viewport. */
  hasOverflowX: boolean,
  /** The content is taller than the viewport. */
  hasOverflowY: boolean,
  /** There is content hidden past the inline start edge. */
  overflowXStart: boolean,
  /** There is content hidden past the inline end edge. */
  overflowXEnd: boolean,
  /** There is content hidden past the top edge. */
  overflowYStart: boolean,
  /** There is content hidden past the bottom edge. */
  overflowYEnd: boolean,
};

export type ScrollAreaEdgeThreshold = number | {
  xStart?: number,
  xEnd?: number,
  yStart?: number,
  yEnd?: number,
};

export type BaseScrollAreaRootProps = ComponentProps<"div"> & {
  render?: RenderProp<"div", ScrollAreaState>,
  /**
   * How many pixels must be scrolled past an edge before its `data-overflow-*` attribute is set.
   * One number for all edges, or one per edge.
   * @default 0
   */
  overflowEdgeThreshold?: ScrollAreaEdgeThreshold,
};

/**
 * Groups the parts of a scroll area. Put a `BaseScrollArea.Viewport` and the scrollbars inside it.
 * Give it a height (`h-64`) or a maximum height (`max-h-64`). Renders a `<div>`.
 */
const BaseScrollAreaRoot = ({ className, ...otherProps }: BaseScrollAreaRootProps) => (
  <ScrollArea.Root
    {...otherProps}
    className={cn("relative flex flex-col overflow-hidden", className)}
  />
);

export default BaseScrollAreaRoot;
