"use client";
import { Menu } from "@base-ui/react/menu";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

export type MenuInputState = {
  /** Whether the input shows its focus. Cleared while an item is highlighted with the arrow keys. */
  highlighted: boolean,
};

type BaseMenuInputProps = Omit<ComponentProps<"input">, "value" | "defaultValue"> & {
  render?: RenderProp<"input", MenuInputState>,
};

/**
 * The search box of a `filterable` menu: put it in the popup, outside the `List`. Typing filters the items.
 * Renders an `<input>`, with `data-highlighted` while it has the visual focus.
 */
const BaseMenuInput = (props: BaseMenuInputProps) => <Menu.Input {...props} />;

export default BaseMenuInput;
