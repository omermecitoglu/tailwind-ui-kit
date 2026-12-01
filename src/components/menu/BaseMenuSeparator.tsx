"use client";
import { Menu } from "@base-ui/react/menu";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

export type MenuSeparatorState = {
  orientation: "horizontal" | "vertical",
};

type BaseMenuSeparatorProps = ComponentProps<"div"> & {
  render?: RenderProp<"div", MenuSeparatorState>,
  /** @default "horizontal" */
  orientation?: "horizontal" | "vertical",
};

/** A line between items or groups. Renders a `<div>` with `role="separator"` and `data-orientation`. */
const BaseMenuSeparator = (props: BaseMenuSeparatorProps) => <Menu.Separator {...props} />;

export default BaseMenuSeparator;
