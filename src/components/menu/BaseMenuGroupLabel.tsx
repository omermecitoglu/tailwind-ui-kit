"use client";
import { Menu } from "@base-ui/react/menu";
import { cn } from "cn";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

type BaseMenuGroupLabelProps = ComponentProps<"div"> & {
  render?: RenderProp<"div">,
};

/** Names the group it's in. Renders a `<div>`. */
const BaseMenuGroupLabel = ({ className, ...otherProps }: BaseMenuGroupLabelProps) => (
  <Menu.GroupLabel
    {...otherProps}
    className={cn(
      "px-3",
      "py-1.5",
      "text-xs",
      "font-medium",
      "select-none",
      className,
    )}
  />
);

export default BaseMenuGroupLabel;
