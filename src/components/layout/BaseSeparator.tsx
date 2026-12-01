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
const BaseSeparator = ({ orientation = "horizontal", className, ...otherProps }: BaseSeparatorProps) => (
  <Separator
    {...otherProps}
    orientation={orientation}
    // Plain utilities (not `data-[orientation=…]:` variants) so the consumer's `className` can override the size
    className={cn("shrink-0", {
      "h-px w-full": orientation === "horizontal",
      "w-px self-stretch": orientation === "vertical",
    }, className)}
  />
);

export default BaseSeparator;
