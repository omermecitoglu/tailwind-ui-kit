"use client";
import { Toolbar } from "@base-ui/react/toolbar";
import { cn } from "cn";
import { ToolbarOrientationContext } from "./ToolbarContext";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

export type ToolbarOrientation = "horizontal" | "vertical";

export type ToolbarState = {
  /** The whole toolbar is disabled. */
  disabled: boolean,
  orientation: ToolbarOrientation,
};

export type ToolbarItemState = ToolbarState & {
  /** The item stays focusable while disabled. */
  focusable: boolean,
};

export type BaseToolbarRootProps = ComponentProps<"div"> & {
  render?: RenderProp<"div", ToolbarState>,
  /**
   * Arrow keys move focus along this axis.
   * @default "horizontal"
   */
  orientation?: ToolbarOrientation,
  /** Disables every item in the toolbar. */
  disabled?: boolean,
  /**
   * Moves focus to the other end of the toolbar when the arrow keys reach an end.
   * @default true
   */
  loopFocus?: boolean,
};

/**
 * A row (or column) of buttons, links and inputs that the arrow keys move through, with one tab stop.
 * Renders a `<div>` with `role="toolbar"`.
 */
const BaseToolbarRoot = ({ orientation = "horizontal", className, ...otherProps }: BaseToolbarRootProps) => (
  <ToolbarOrientationContext value={orientation}>
    <Toolbar.Root
      {...otherProps}
      orientation={orientation}
      // Plain utilities (not `data-[orientation=…]:` variants) so the consumer's `className` can override them
      className={cn("flex gap-1", {
        "flex-row items-center": orientation === "horizontal",
        "flex-col items-stretch": orientation === "vertical",
      }, className)}
    />
  </ToolbarOrientationContext>
);

export default BaseToolbarRoot;
