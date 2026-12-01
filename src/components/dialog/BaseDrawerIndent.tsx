"use client";
import { Drawer } from "@base-ui/react/drawer";
import { cn } from "cn";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

export type DrawerIndentState = {
  /** Whether any drawer inside the nearest `DrawerProvider` is open. */
  active: boolean,
};

type BaseDrawerIndentProps = ComponentProps<"div"> & {
  render?: RenderProp<"div", DrawerIndentState>,
};

/**
 * Wraps the app's main UI, which scales down slightly while a drawer is open and follows the swipe back.
 * Needs a `DrawerProvider` around it. Renders a `<div>`, with `data-active` (or `data-inactive`).
 */
const BaseDrawerIndent = ({ className, ...otherProps }: BaseDrawerIndentProps) => (
  <Drawer.Indent
    {...otherProps}
    className={cn(
      "relative",
      "origin-top",
      "transition-transform",
      "duration-450",
      "ease-[cubic-bezier(0.32,0.72,0,1)]",
      "data-active:[transform:scale(calc(0.97_+_0.03*var(--drawer-swipe-progress)))]",
      "motion-reduce:transition-none",
      className,
    )}
  />
);

export default BaseDrawerIndent;
