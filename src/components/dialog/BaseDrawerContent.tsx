"use client";
import { Drawer } from "@base-ui/react/drawer";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

type BaseDrawerContentProps = ComponentProps<"div"> & {
  render?: RenderProp<"div">,
};

/**
 * Wraps the drawer's contents. Mouse drags that start inside it select text instead of swiping
 * the drawer (touch swipes still work). Renders a `<div>`.
 */
const BaseDrawerContent = (props: BaseDrawerContentProps) => <Drawer.Content {...props} />;

export default BaseDrawerContent;
