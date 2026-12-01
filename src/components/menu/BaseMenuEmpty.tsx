"use client";
import { Menu } from "@base-ui/react/menu";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

type BaseMenuEmptyProps = ComponentProps<"div"> & {
  render?: RenderProp<"div">,
};

/**
 * Its children are shown only when no item of a `filterable` menu matches. Renders a `<div>` that is always
 * there (it's a live region), so give it spacing with `not-empty:` or remove it with `empty:` variants.
 */
const BaseMenuEmpty = (props: BaseMenuEmptyProps) => <Menu.Empty {...props} />;

export default BaseMenuEmpty;
