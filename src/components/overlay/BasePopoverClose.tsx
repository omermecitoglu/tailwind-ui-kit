"use client";
import { Popover } from "@base-ui/react/popover";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

export type PopoverCloseState = {
  disabled: boolean,
};

type BasePopoverCloseProps = ComponentProps<"button"> & {
  render?: RenderProp<"button", PopoverCloseState>,
  /** Set to `false` when `render` doesn't render a `<button>`. */
  nativeButton?: boolean,
};

/** A button that closes the popover. Renders a `<button>`. */
const BasePopoverClose = (props: BasePopoverCloseProps) => <Popover.Close {...props} />;

export default BasePopoverClose;
