import { cn } from "cn";
import highlightOutline from "../../utils/highlightOutline";
import type { AutocompleteInputState } from "./autocompleteTypes";

/** State of the input and the input group. The same as `BaseAutocomplete`'s: both share the input. */
export type ComboboxInputState = AutocompleteInputState;

/** State of the trigger. */
export type ComboboxTriggerState = ComboboxInputState & {
  disabled: boolean,
  /** Whether nothing is selected. */
  placeholder: boolean,
};

/** State of an item, including the "create" item. */
export type ComboboxItemState = {
  disabled: boolean,
  /** Whether the item is highlighted with the keyboard or the pointer. */
  highlighted: boolean,
  selected: boolean,
};

/** The layout of an item, shared by `Item` and `CreateItem`. */
export const comboboxItemClassName = cn("flex cursor-default items-center gap-2 select-none", highlightOutline);
