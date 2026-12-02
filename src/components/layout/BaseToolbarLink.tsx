"use client";
import { Toolbar } from "@base-ui/react/toolbar";
import { cn } from "cn";
import type { ToolbarOrientation } from "./BaseToolbarRoot";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

export type ToolbarLinkState = {
  orientation: ToolbarOrientation,
};

type BaseToolbarLinkProps = ComponentProps<"a"> & {
  /** Replaces the `<a>`, e.g. `render={<NextLink href="/" />}` for a router link. */
  render?: RenderProp<"a", ToolbarLinkState>,
};

/** A link that the toolbar's arrow keys move to. Renders an `<a>`. */
const BaseToolbarLink = ({ className, ...otherProps }: BaseToolbarLinkProps) => (
  <Toolbar.Link
    {...otherProps}
    className={cn("inline-flex items-center outline-0 focus-visible:outline-2 focus-visible:outline-offset-2", className)}
  />
);

export default BaseToolbarLink;
