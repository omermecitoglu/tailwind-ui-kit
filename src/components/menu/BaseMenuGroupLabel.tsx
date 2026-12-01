"use client";
import { Menu } from "@base-ui/react/menu";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

type BaseMenuGroupLabelProps = ComponentProps<"div"> & {
  render?: RenderProp<"div">,
};

/** The heading that names a group. Renders a `<div>`. */
const BaseMenuGroupLabel = (props: BaseMenuGroupLabelProps) => <Menu.GroupLabel {...props} />;

export default BaseMenuGroupLabel;
