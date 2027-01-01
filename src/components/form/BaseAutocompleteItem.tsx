"use client";
import { Autocomplete } from "@base-ui/react/autocomplete";
import { cn } from "cn";
import highlightOutline from "../../utils/highlightOutline";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

export type AutocompleteItemState = {
  disabled: boolean,
  /** Whether the item is highlighted with the keyboard or the pointer. */
  highlighted: boolean,
};

type BaseAutocompleteItemProps = Omit<ComponentProps<"div">, "id"> & {
  render?: RenderProp<"div", AutocompleteItemState>,
  /** The item. Its text (or `itemToStringValue`'s result) fills the input when the item is chosen. */
  value?: unknown,
  /** The item's position in the list. Saves the lookup in long lists. */
  index?: number,
  disabled?: boolean,
  /** Set to `true` when `render` renders a `<button>`. */
  nativeButton?: boolean,
};

/** An option in the list. Renders a `<div>`, with `data-highlighted` and `data-disabled`. */
const BaseAutocompleteItem = ({ className, ...otherProps }: BaseAutocompleteItemProps) => (
  <Autocomplete.Item
    {...otherProps}
    className={cn("flex cursor-default items-center gap-2 select-none", highlightOutline, className)}
  />
);

export default BaseAutocompleteItem;
