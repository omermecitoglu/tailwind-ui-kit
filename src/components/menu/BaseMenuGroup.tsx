"use client";
import { Menu } from "@base-ui/react/menu";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

type BaseMenuGroupProps = ComponentProps<"div"> & {
  render?: RenderProp<"div">,
};

/** Groups related items. Label it with a `GroupLabel` inside. Renders a `<div>` with `role="group"`. */
const BaseMenuGroup = (props: BaseMenuGroupProps) => (
  <Menu.Group {...props} />
);

export default BaseMenuGroup;
