"use client";
import { Select } from "@base-ui/react/select";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

type BaseSelectGroupProps = ComponentProps<"div"> & {
  render?: RenderProp<"div">,
};

/** Groups related items under a `GroupLabel`. Renders a `<div>` with `role="group"`. */
const BaseSelectGroup = (props: BaseSelectGroupProps) => (
  <Select.Group {...props} />
);

export default BaseSelectGroup;
