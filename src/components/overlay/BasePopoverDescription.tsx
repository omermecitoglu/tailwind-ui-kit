"use client";
import { Popover } from "@base-ui/react/popover";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

type BasePopoverDescriptionProps = ComponentProps<"p"> & {
  render?: RenderProp<"p">,
};

/** A paragraph that describes the popover to assistive technology. Renders a `<p>`. */
const BasePopoverDescription = (props: BasePopoverDescriptionProps) => <Popover.Description {...props} />;

export default BasePopoverDescription;
