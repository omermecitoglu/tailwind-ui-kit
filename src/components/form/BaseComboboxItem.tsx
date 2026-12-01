"use client";
import { Combobox } from "@base-ui/react/combobox";
import { cn } from "cn";
import { type ComboboxItemState, comboboxItemClassName } from "./comboboxTypes";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

type BaseComboboxItemProps = Omit<ComponentProps<"div">, "id"> & {
  render?: RenderProp<"div", ComboboxItemState>,
  /** The item. Choosing it makes it the value (or adds it, with `multiple`). */
  value?: unknown,
  /** The item's position in the list. Saves the lookup in long lists. */
  index?: number,
  disabled?: boolean,
  /** Set to `true` when `render` renders a `<button>`. */
  nativeButton?: boolean,
};

/** An option in the list. Renders a `<div>`, with `data-highlighted`, `data-selected` and `data-disabled`. */
const BaseComboboxItem = ({ className, ...otherProps }: BaseComboboxItemProps) => (
  <Combobox.Item {...otherProps} className={cn(comboboxItemClassName, className)} />
);

export default BaseComboboxItem;
