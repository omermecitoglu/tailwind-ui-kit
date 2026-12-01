"use client";
import { Menu } from "@base-ui/react/menu";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

export type MenuClearState = {
  disabled: boolean,
};

type BaseMenuClearProps = ComponentProps<"button"> & {
  render?: RenderProp<"button", MenuClearState>,
  /** Set to `false` when `render` doesn't render a `<button>`. */
  nativeButton?: boolean,
};

/**
 * A button that clears the search box of a `filterable` menu. Renders a `<button>`, only while there's a query.
 * It's a pointer shortcut: out of the tab order and hidden from assistive technology (`aria-hidden`).
 */
const BaseMenuClear = (props: BaseMenuClearProps) => <Menu.Clear {...props} />;

export default BaseMenuClear;
