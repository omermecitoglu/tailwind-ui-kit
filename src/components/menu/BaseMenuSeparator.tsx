"use client";
import { Separator } from "@base-ui/react/separator";
import { cn } from "cn";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

export type MenuSeparatorState = {
  orientation: "horizontal" | "vertical",
};

type BaseMenuSeparatorProps = ComponentProps<"div"> & {
  render?: RenderProp<"div", MenuSeparatorState>,
};

/** A line between items. Renders a `<div>` with `role="separator"`. Give it a color with `className`. */
const BaseMenuSeparator = ({ className, ...otherProps }: BaseMenuSeparatorProps) => (
  <Separator {...otherProps} className={cn("my-1", "h-px", className)} />
);

export default BaseMenuSeparator;
