"use client";
import { Autocomplete } from "@base-ui/react/autocomplete";
import BaseAutocompleteClear from "./BaseAutocompleteClear";
import BaseAutocompleteCollection from "./BaseAutocompleteCollection";
import BaseAutocompleteEmpty from "./BaseAutocompleteEmpty";
import BaseAutocompleteGroup from "./BaseAutocompleteGroup";
import BaseAutocompleteGroupLabel from "./BaseAutocompleteGroupLabel";
import BaseAutocompleteIcon from "./BaseAutocompleteIcon";
import BaseAutocompleteInput from "./BaseAutocompleteInput";
import BaseAutocompleteInputGroup from "./BaseAutocompleteInputGroup";
import BaseAutocompleteItem from "./BaseAutocompleteItem";
import BaseAutocompleteList from "./BaseAutocompleteList";
import BaseAutocompletePopup from "./BaseAutocompletePopup";
import BaseAutocompleteRow from "./BaseAutocompleteRow";
import BaseAutocompleteSeparator from "./BaseAutocompleteSeparator";
import BaseAutocompleteStatus from "./BaseAutocompleteStatus";
import BaseAutocompleteTrigger from "./BaseAutocompleteTrigger";
import BaseAutocompleteValue from "./BaseAutocompleteValue";
import type { ComponentProps, ReactNode, Ref, RefObject } from "react";

/** A group of items in `items`: any object with an `items` array, e.g. `{ label: "Fruits", items: [...] }`. */
export type AutocompleteItemGroup<Item> = {
  items: readonly Item[],
};

/** Imperative actions, through `actionsRef`. */
export type AutocompleteActions = {
  /** Closes the popup. */
  close: () => void,
};

/** Why the highlighted item changed: arrow keys, the pointer, or anything else (typing, `autoHighlight`, …). */
export type AutocompleteHighlightReason = "keyboard" | "pointer" | "none";

type BaseAutocompleteProps<Item> = {
  /**
   * The items, flat or in groups. They're filtered by the input's value and passed to the
   * function children of `List` (and of `Collection` in groups).
   */
  items?: readonly Item[] | readonly AutocompleteItemGroup<Item>[],
  /**
   * Items you filtered yourself (e.g. with `useAutocompleteFilter`), shown instead of filtering `items`.
   * Keep the same flat or grouped shape.
   */
  filteredItems?: readonly Item[] | readonly AutocompleteItemGroup<Item>[],
  /** Decides whether an item matches the query. `null` turns filtering off. Defaults to a case-insensitive "contains". */
  filter?: ((item: Item, query: string, itemToString?: (item: Item) => string) => boolean) | null,
  /** Shows at most this many matching items. @default -1 (no limit) */
  limit?: number,
  /**
   * - `list`: items are filtered by the input's value.
   * - `both`: filtered, and the highlighted item fills the input temporarily (inline completion).
   * - `inline`: not filtered, with inline completion.
   * - `none`: not filtered, without inline completion.
   * @default "list"
   */
  mode?: "list" | "both" | "inline" | "none",
  /**
   * Turns an object item into the text put in the input and submitted.
   * `{ value, label }` objects use their `label` without it.
   */
  itemToStringValue?: (item: Item) => string,
  /** The input's value, controlled. */
  value?: string,
  /** The input's initial value, uncontrolled. */
  defaultValue?: string,
  /** Called with the new value and the DOM event that changed it (none when it was changed from code). */
  onValueChange?: (value: string, event: Event | undefined) => void,
  open?: boolean,
  defaultOpen?: boolean,
  /** Called with the new state and the DOM event that changed it (none when it was changed from code). */
  onOpenChange?: (open: boolean, event: Event | undefined) => void,
  /** Called after the open or close transition ends. */
  onOpenChangeComplete?: (open: boolean) => void,
  /** Opens the popup when the input is clicked. */
  openOnInputClick?: boolean,
  /** Highlights the first match while typing, or `"always"` (also when the popup opens). */
  autoHighlight?: boolean | "always",
  /** Keeps the highlight when the pointer leaves the list. */
  keepHighlight?: boolean,
  /**
   * Set to `false` to stop the pointer from highlighting items, so `:hover` and `data-highlighted` can differ.
   * @default true
   */
  highlightItemOnHover?: boolean,
  /** Called when an item is highlighted, or with `undefined` when none is. */
  onItemHighlighted?: (item: Item | undefined, details: { reason: AutocompleteHighlightReason, index: number }) => void,
  /** Wraps keyboard navigation from the last item to the first and back. @default true */
  loopFocus?: boolean,
  /** Submits the form when an item is chosen, e.g. for a search box. */
  submitOnItemClick?: boolean,
  /** Lays items out in `Row`s, navigated with all four arrow keys. */
  grid?: boolean,
  /** Renders the list in place, without the popup. Use it with `open`. */
  inline?: boolean,
  /** Locks page scroll and blocks outside pointer input while open. */
  modal?: boolean,
  /** Set when the list is rendered by a virtualizer, with each item's `index`. */
  virtualized?: boolean,
  /** The locale used by the default filter. Defaults to the user's locale. */
  locale?: Intl.LocalesArgument,
  /** The input's `name`. Inside a `BaseFormField`, the field's name is used. */
  name?: string,
  /** The `id` of a `<form>` to submit with, when the autocomplete isn't inside it. */
  form?: string,
  /** The `id` of the input. */
  id?: string,
  required?: boolean,
  disabled?: boolean,
  readOnly?: boolean,
  /** A ref to the hidden `<input>` used for validation. */
  inputRef?: Ref<HTMLInputElement>,
  /** Imperative actions, e.g. `actionsRef.current?.close()`. */
  actionsRef?: RefObject<AutocompleteActions | null>,
  children?: ReactNode,
};

/** Groups the parts of an autocomplete and holds its value. Renders no element. */
const BaseAutocomplete = <Item,>({
  onValueChange,
  onOpenChange,
  onItemHighlighted,
  ...otherProps
}: BaseAutocompleteProps<Item>) => (
  <Autocomplete.Root
    {...otherProps as ComponentProps<typeof Autocomplete.Root>}
    onValueChange={onValueChange && ((value, details) => onValueChange(value, details.event))}
    onOpenChange={onOpenChange && ((open, details) => onOpenChange(open, details.event))}
    onItemHighlighted={onItemHighlighted && ((item, details) => (
      onItemHighlighted(item, { reason: details.reason, index: details.index })
    ))}
  />
);

export default Object.assign(BaseAutocomplete, {
  InputGroup: BaseAutocompleteInputGroup,
  Input: BaseAutocompleteInput,
  Trigger: BaseAutocompleteTrigger,
  Icon: BaseAutocompleteIcon,
  Clear: BaseAutocompleteClear,
  Value: BaseAutocompleteValue,
  Popup: BaseAutocompletePopup,
  Status: BaseAutocompleteStatus,
  Empty: BaseAutocompleteEmpty,
  List: BaseAutocompleteList,
  Row: BaseAutocompleteRow,
  Item: BaseAutocompleteItem,
  Separator: BaseAutocompleteSeparator,
  Group: BaseAutocompleteGroup,
  GroupLabel: BaseAutocompleteGroupLabel,
  Collection: BaseAutocompleteCollection,
});
