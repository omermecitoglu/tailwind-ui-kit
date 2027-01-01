"use client";
import { Select } from "@base-ui/react/select";
import { cn } from "cn";
import highlightOutline from "../../utils/highlightOutline";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

export type SelectItemState = {
  disabled: boolean,
  selected: boolean,
  /** Whether the item is highlighted with the keyboard or the pointer. */
  highlighted: boolean,
};

type BaseSelectItemProps = Omit<ComponentProps<"div">, "id"> & {
  render?: RenderProp<"div", SelectItemState>,
  /** The value the item selects. `null` makes it a "none" item that clears the selection. */
  value?: unknown,
  /** The item's text for typeahead, when it differs from its text content. */
  label?: string,
  disabled?: boolean,
  /** Set to `true` when `render` renders a `<button>`. */
  nativeButton?: boolean,
};

/**
 * An option in the list. Put its text in `ItemText`, so the trigger can show it.
 * Renders a `<div>`, with `data-selected`, `data-highlighted` and `data-disabled`.
 */
const BaseSelectItem = ({ className, ...otherProps }: BaseSelectItemProps) => (
  <Select.Item
    {...otherProps}
    className={cn("flex cursor-default items-center gap-2 select-none", highlightOutline, className)}
  />
);

export default BaseSelectItem;
