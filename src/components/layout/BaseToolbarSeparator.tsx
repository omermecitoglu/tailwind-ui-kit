"use client";
import { Toolbar } from "@base-ui/react/toolbar";
import { type ComponentProps, use } from "react";
import { type SeparatorState } from "./BaseSeparator";
import { ToolbarOrientationContext } from "./ToolbarContext";
import { type SeparatorOrientation, separatorClassName } from "./separatorStyles";
import type { RenderProp } from "../../utils/render";

type BaseToolbarSeparatorProps = ComponentProps<"div"> & {
  render?: RenderProp<"div", SeparatorState>,
  /** Defaults to the opposite of the toolbar's, so a horizontal toolbar gets vertical lines. */
  orientation?: SeparatorOrientation,
};

/** A `1px` line between toolbar items, like `BaseSeparator`. Give it a color with `className`. Renders a `<div>`. */
const BaseToolbarSeparator = ({ orientation: orientationProp, className, ...otherProps }: BaseToolbarSeparatorProps) => {
  const toolbarOrientation = use(ToolbarOrientationContext);
  const orientation = orientationProp ?? (toolbarOrientation === "horizontal" ? "vertical" : "horizontal");
  return (
    <Toolbar.Separator
      {...otherProps}
      orientation={orientation}
      className={separatorClassName(orientation, className)}
    />
  );
};

export default BaseToolbarSeparator;
