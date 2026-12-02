"use client";
import { ScrollArea } from "@base-ui/react/scroll-area";
import { cn } from "cn";
import type { ScrollAreaState } from "./BaseScrollAreaRoot";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

export type ScrollAreaOrientation = "vertical" | "horizontal";

export type ScrollAreaSize = "lg" | "md" | "sm" | "xs";

export type ScrollbarState = ScrollAreaState & {
  /** The pointer is over the scroll area. */
  hovering: boolean,
  orientation: ScrollAreaOrientation,
};

type BaseScrollAreaScrollbarProps = ComponentProps<"div"> & {
  render?: RenderProp<"div", ScrollbarState>,
  /** @default "vertical" */
  orientation?: ScrollAreaOrientation,
  /** The scrollbar's thickness. */
  size?: ScrollAreaSize,
  /**
   * Keeps the scrollbar in the DOM when its axis doesn't overflow.
   * @default false
   */
  keepMounted?: boolean,
};

/**
 * A scrollbar along one edge of the root, positioned by Base UI. Put a `BaseScrollArea.Thumb` inside it.
 * It is only rendered while its axis overflows, unless `keepMounted`. Renders a `<div>`.
 */
const BaseScrollAreaScrollbar = ({
  orientation = "vertical",
  size = "md",
  className,
  ...otherProps
}: BaseScrollAreaScrollbarProps) => (
  <ScrollArea.Scrollbar
    {...otherProps}
    orientation={orientation}
    // Plain utilities (not `data-[orientation=…]:` variants) so the consumer's `className` can override the thickness.
    // The thumb stretches across the scrollbar; Base UI sets its length inline.
    className={cn("flex", orientation === "vertical" ? {
      "flex-col": true,
      "w-3": size === "lg",
      "w-2.5": size === "md",
      "w-2": size === "sm",
      "w-1.5": size === "xs",
    } : {
      "flex-row": true,
      "h-3": size === "lg",
      "h-2.5": size === "md",
      "h-2": size === "sm",
      "h-1.5": size === "xs",
    }, className)}
  />
);

export default BaseScrollAreaScrollbar;
