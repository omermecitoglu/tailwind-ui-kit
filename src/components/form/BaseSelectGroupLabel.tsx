"use client";
import { Select } from "@base-ui/react/select";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

type BaseSelectGroupLabelProps = ComponentProps<"div"> & {
  render?: RenderProp<"div">,
};

/** The heading that names a group. Renders a `<div>`. */
const BaseSelectGroupLabel = (props: BaseSelectGroupLabelProps) => (
  <Select.GroupLabel {...props} />
);

export default BaseSelectGroupLabel;
