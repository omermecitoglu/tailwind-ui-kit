"use client";
import { Autocomplete } from "@base-ui/react/autocomplete";
import { cn } from "cn";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps, ReactNode } from "react";

export type AutocompleteListState = {
  /** Whether no item matches. */
  empty: boolean,
};

type BaseAutocompleteListProps<Item> = Omit<ComponentProps<"div">, "children"> & {
  render?: RenderProp<"div", AutocompleteListState>,
  /** The items, or a function that renders each filtered item (or group) of `BaseAutocomplete`'s `items`. */
  children?: ReactNode | ((item: Item, index: number) => ReactNode),
};

/** The scrollable list of items. Renders a `<div>`, with `data-empty` when no item matches. */
const BaseAutocompleteList = <Item,>({ className, ...otherProps }: BaseAutocompleteListProps<Item>) => (
  <Autocomplete.List
    {...otherProps as ComponentProps<typeof Autocomplete.List>}
    className={cn("min-h-0 flex-1 overflow-y-auto overscroll-contain outline-none", className)}
  />
);

export default BaseAutocompleteList;
