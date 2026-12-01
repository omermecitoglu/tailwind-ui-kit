"use client";
import { Autocomplete } from "@base-ui/react/autocomplete";
import type { ReactNode } from "react";

type BaseAutocompleteCollectionProps<Item> = {
  /** Renders each filtered item of the surrounding `Group`'s `items`. */
  children: (item: Item, index: number) => ReactNode,
};

/** Renders the filtered items of a group. Renders no element. */
const BaseAutocompleteCollection = <Item,>({ children }: BaseAutocompleteCollectionProps<Item>) => (
  <Autocomplete.Collection>{children as (item: unknown, index: number) => ReactNode}</Autocomplete.Collection>
);

export default BaseAutocompleteCollection;
