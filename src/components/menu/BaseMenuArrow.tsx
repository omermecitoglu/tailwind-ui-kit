"use client";
import { Menu } from "@base-ui/react/menu";
import type { MenuSide } from "./BaseMenuPopup";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

export type MenuArrowState = {
  open: boolean,
  side: MenuSide,
  align: "start" | "center" | "end",
  /** Whether the arrow can't point at the center of the anchor. */
  uncentered: boolean,
};

type BaseMenuArrowProps = ComponentProps<"div"> & {
  render?: RenderProp<"div", MenuArrowState>,
};

/**
 * An arrow that points at the anchor. Put it inside `Popup`.
 * Renders a `<div>` with `data-side` and `data-align`. Size and draw it with `className` or `children`.
 */
const BaseMenuArrow = (props: BaseMenuArrowProps) => (
  <Menu.Arrow {...props} />
);

export default BaseMenuArrow;
