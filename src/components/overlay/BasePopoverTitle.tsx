"use client";
import { Popover } from "@base-ui/react/popover";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

type BasePopoverTitleProps = ComponentProps<"h2"> & {
  render?: RenderProp<"h2">,
};

/** The popover's heading, which also names the popup. Renders an `<h2>`. */
const BasePopoverTitle = (props: BasePopoverTitleProps) => <Popover.Title {...props} />;

export default BasePopoverTitle;
