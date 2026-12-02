"use client";
import { Toolbar } from "@base-ui/react/toolbar";
import { cn } from "cn";
import { type ComponentProps, use } from "react";
import { ToolbarOrientationContext } from "./ToolbarContext";
import type { ToolbarState } from "./BaseToolbarRoot";
import type { RenderProp } from "../../utils/render";

type BaseToolbarGroupProps = ComponentProps<"div"> & {
  render?: RenderProp<"div", ToolbarState>,
  /** Disables every item in the group. */
  disabled?: boolean,
};

/** Groups related toolbar items, laid out along the toolbar's orientation. Renders a `<div>` with `role="group"`. */
const BaseToolbarGroup = ({ className, ...otherProps }: BaseToolbarGroupProps) => {
  const orientation = use(ToolbarOrientationContext);
  return (
    <Toolbar.Group
      {...otherProps}
      className={cn("flex gap-1", {
        "flex-row items-center": orientation === "horizontal",
        "flex-col items-stretch": orientation === "vertical",
      }, className)}
    />
  );
};

export default BaseToolbarGroup;
