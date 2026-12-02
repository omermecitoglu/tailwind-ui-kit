"use client";
import { Separator } from "@base-ui/react/separator";
import { type SeparatorOrientation, separatorClassName } from "./separatorStyles";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

export type SeparatorState = {
  orientation: SeparatorOrientation,
};

type BaseSeparatorProps = ComponentProps<"div"> & {
  render?: RenderProp<"div", SeparatorState>,
  /** @default "horizontal" */
  orientation?: SeparatorOrientation,
};

/**
 * A `1px` line that screen readers announce. Renders a `<div>` with `role="separator"`,
 * `aria-orientation` and `data-orientation`. Give it a color with `className`.
 */
const BaseSeparator = ({ orientation = "horizontal", className, ...otherProps }: BaseSeparatorProps) => (
  <Separator
    {...otherProps}
    orientation={orientation}
    className={separatorClassName(orientation, className)}
  />
);

export default BaseSeparator;
