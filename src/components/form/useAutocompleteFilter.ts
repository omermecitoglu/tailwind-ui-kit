"use client";
import { Autocomplete } from "@base-ui/react/autocomplete";

/** Locale-aware string matchers. `itemToString` turns an object item into the text to match. */
export type AutocompleteFilter = {
  /** Whether the item contains the query anywhere. */
  contains: <Item>(item: Item, query: string, itemToString?: (item: Item) => string) => boolean,
  /** Whether the item starts with the query. */
  startsWith: <Item>(item: Item, query: string, itemToString?: (item: Item) => string) => boolean,
  /** Whether the item ends with the query. */
  endsWith: <Item>(item: Item, query: string, itemToString?: (item: Item) => string) => boolean,
};

export type UseAutocompleteFilterOptions = Intl.CollatorOptions & {
  /** Defaults to the user's locale. */
  locale?: Intl.LocalesArgument,
};

/**
 * Returns locale-aware matchers (`Intl.Collator`, case- and accent-insensitive by default with
 * `sensitivity: "base"`) for `BaseAutocomplete`'s `filter` prop, or for filtering items yourself
 * (e.g. before passing `filteredItems`).
 */
export default function useAutocompleteFilter(options?: UseAutocompleteFilterOptions): AutocompleteFilter {
  return Autocomplete.useFilter(options);
}
