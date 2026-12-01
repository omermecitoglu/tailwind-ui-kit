"use client";
import { Menu } from "@base-ui/react/menu";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

export type MenuViewportState = {
  /** The direction the new trigger is in, relative to the previous one (e.g. `"right"`). */
  activationDirection: string | undefined,
  /** Whether the content is changing from one trigger's to another's. */
  transitioning: boolean,
};

type BaseMenuViewportProps = ComponentProps<"div"> & {
  render?: RenderProp<"div", MenuViewportState>,
};

/**
 * Animates the popup's content when one menu is opened by several triggers and its content depends
 * on the trigger. Wrap the content in it, inside the popup. Renders a `<div>`, with
 * `data-activation-direction` and `data-transitioning`.
 */
const BaseMenuViewport = (props: BaseMenuViewportProps) => <Menu.Viewport {...props} />;

export default BaseMenuViewport;
