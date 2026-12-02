"use client";
import { ScrollArea } from "@base-ui/react/scroll-area";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

type BaseScrollAreaCornerProps = ComponentProps<"div"> & {
  render?: RenderProp<"div">,
};

/**
 * Fills the square where the two scrollbars meet. Base UI positions and sizes it,
 * and only renders it while both scrollbars are shown. Renders an `aria-hidden` `<div>`.
 */
const BaseScrollAreaCorner = (props: BaseScrollAreaCornerProps) => (
  <ScrollArea.Corner {...props} />
);

export default BaseScrollAreaCorner;
