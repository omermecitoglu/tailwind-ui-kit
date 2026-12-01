"use client";
import { Select } from "@base-ui/react/select";
import { cn } from "cn";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

type BaseSelectListProps = ComponentProps<"div"> & {
  render?: RenderProp<"div">,
};

/** The scrollable list of items, never taller than the space left in the viewport. Renders a `<div>`. */
const BaseSelectList = ({ className, ...otherProps }: BaseSelectListProps) => (
  <Select.List
    {...otherProps}
    className={cn("max-h-(--available-height) overflow-y-auto overscroll-contain outline-none", className)}
  />
);

export default BaseSelectList;
