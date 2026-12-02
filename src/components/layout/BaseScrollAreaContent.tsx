"use client";
import { ScrollArea } from "@base-ui/react/scroll-area";
import type { ScrollAreaState } from "./BaseScrollAreaRoot";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

type BaseScrollAreaContentProps = ComponentProps<"div"> & {
  render?: RenderProp<"div", ScrollAreaState>,
};

/**
 * Holds the scrollable content inside the viewport. It is at least as wide as its content,
 * so wide content overflows horizontally. Renders a `<div>`.
 */
const BaseScrollAreaContent = (props: BaseScrollAreaContentProps) => (
  <ScrollArea.Content {...props} />
);

export default BaseScrollAreaContent;
