"use client";
import { Separator } from "@base-ui/react/separator";
import { cn } from "cn";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

export type SeparatorState = {
  orientation: "horizontal" | "vertical",
};

type BaseSeparatorProps = ComponentProps<"div"> & {
  render?: RenderProp<"div", SeparatorState>,
  /** @default "horizontal" */
  orientation?: "horizontal" | "vertical",
};

/**
 * A `1px` line that screen readers announce. Renders a `<div>` with `role="separator"`,
 * `aria-orientation` and `data-orientation`. Give it a color with `className`.
 */
const BaseSeparator = ({ className, ...otherProps }: BaseSeparatorProps) => (
  <Separator
    {...otherProps}
    className={cn(
      "shrink-0",
      "data-[orientation=horizontal]:h-px",
      "data-[orientation=horizontal]:w-full",
      "data-[orientation=vertical]:w-px",
      "data-[orientation=vertical]:self-stretch",
      className,
    )}
  />
);

export default BaseSeparator;
