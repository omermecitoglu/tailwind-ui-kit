"use client";
import { Drawer } from "@base-ui/react/drawer";
import { cn } from "cn";
import type { DrawerIndentState } from "./BaseDrawerIndent";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

type BaseDrawerIndentBackgroundProps = ComponentProps<"div"> & {
  render?: RenderProp<"div", DrawerIndentState>,
};

/**
 * A full-screen layer behind `BaseDrawer.Indent`, seen around the app while it is scaled down.
 * Place it right before the indent and give it a color. Renders a `<div>`, with `data-active` (or `data-inactive`).
 */
const BaseDrawerIndentBackground = ({ className, ...otherProps }: BaseDrawerIndentBackgroundProps) => (
  <Drawer.IndentBackground {...otherProps} className={cn("fixed", "inset-0", className)} />
);

export default BaseDrawerIndentBackground;
