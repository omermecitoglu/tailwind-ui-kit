"use client";
import { Menu } from "@base-ui/react/menu";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

type BaseMenuEmptyProps = ComponentProps<"div"> & {
  render?: RenderProp<"div">,
};

/** Shown only when no item of a `filterable` menu matches. Renders a `<div>` with `role="status"`, only then. */
const BaseMenuEmpty = (props: BaseMenuEmptyProps) => <Menu.Empty {...props} />;

export default BaseMenuEmpty;
