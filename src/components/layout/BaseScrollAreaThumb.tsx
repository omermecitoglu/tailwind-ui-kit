"use client";
import { ScrollArea } from "@base-ui/react/scroll-area";
import { cn } from "cn";
import type { ScrollAreaOrientation } from "./BaseScrollAreaScrollbar";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

export type ScrollAreaThumbState = {
  /** The user is scrolling. */
  scrolling: boolean,
  orientation: ScrollAreaOrientation,
};

type BaseScrollAreaThumbProps = ComponentProps<"div"> & {
  render?: RenderProp<"div", ScrollAreaThumbState>,
};

/**
 * The draggable part of a scrollbar. Its length follows the visible share of the content,
 * and it stretches across the scrollbar. Renders a `<div>`.
 */
const BaseScrollAreaThumb = ({ className, ...otherProps }: BaseScrollAreaThumbProps) => (
  <ScrollArea.Thumb
    {...otherProps}
    className={cn("rounded-full", className)}
  />
);

export default BaseScrollAreaThumb;
