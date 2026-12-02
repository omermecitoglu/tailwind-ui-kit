"use client";
import { Combobox } from "@base-ui/react/combobox";
import { type ComponentProps, type ReactNode, type Ref, type RefObject, useMemo, useState } from "react";
import BaseAutocompleteCollection from "./BaseAutocompleteCollection";
import BaseAutocompleteEmpty from "./BaseAutocompleteEmpty";
import BaseAutocompleteGroup from "./BaseAutocompleteGroup";
import BaseAutocompleteGroupLabel from "./BaseAutocompleteGroupLabel";
import BaseAutocompleteIcon from "./BaseAutocompleteIcon";
import BaseAutocompleteInput from "./BaseAutocompleteInput";
import BaseAutocompletePopup from "./BaseAutocompletePopup";
import BaseAutocompleteRow from "./BaseAutocompleteRow";
import BaseAutocompleteStatus from "./BaseAutocompleteStatus";
import BaseComboboxChip from "./BaseComboboxChip";
import BaseComboboxChipRemove from "./BaseComboboxChipRemove";
import BaseComboboxChips from "./BaseComboboxChips";
import BaseComboboxClear from "./BaseComboboxClear";
import BaseComboboxCreateItem from "./BaseComboboxCreateItem";
import BaseComboboxInputGroup from "./BaseComboboxInputGroup";
import BaseComboboxItem from "./BaseComboboxItem";
import BaseComboboxItemIndicator from "./BaseComboboxItemIndicator";
import BaseComboboxLabel from "./BaseComboboxLabel";
import BaseComboboxList from "./BaseComboboxList";
import BaseComboboxSeparator from "./BaseComboboxSeparator";
import BaseComboboxTrigger from "./BaseComboboxTrigger";
import BaseComboboxValue from "./BaseComboboxValue";
import { ComboboxCreateContext, type CreateOption, createGroup, createOption, isCreateOption } from "./comboboxCreate";

/** A group of items in `items`: any object with an `items` array, e.g. `{ label: "Fruits", items: [...] }`. */
export type ComboboxItemGroup<Item> = {
  items: readonly Item[],
};

/** Imperative actions, through `actionsRef`. */
export type ComboboxActions = {
  /** Closes the popup. */
  close: () => void,
};

/** Why the highlighted item changed: arrow keys, the pointer, or anything else (typing, `autoHighlight`, …). */
export type ComboboxHighlightReason = "keyboard" | "pointer" | "none";

type ComboboxInputValue<Item, Multiple extends boolean | undefined> = Multiple extends true ? readonly Item[] : Item;
type ComboboxOutputValue<Item, Multiple extends boolean | undefined> = Multiple extends true ? Item[] : Item | null;
type ComboboxItems<Item> = readonly Item[] | readonly ComboboxItemGroup<Item>[];

type BaseComboboxProps<Item, Multiple extends boolean | undefined = false> = {
  /**
   * The items, flat or in groups. They're filtered by the input's value and passed to the
   * function children of `List` (and of `Collection` in groups).
   */
  items?: ComboboxItems<Item>,
  /**
   * Items you filtered yourself (e.g. with `useAutocompleteFilter`), shown instead of filtering `items`.
   * Keep the same flat or grouped shape.
   */
  filteredItems?: ComboboxItems<Item>,
  /** Decides whether an item matches the query. `null` turns filtering off. Defaults to a case-insensitive "contains". */
  filter?: ((item: Item, query: string, itemToString?: (item: Item) => string) => boolean) | null,
  /** Shows at most this many matching items. @default -1 (no limit) */
  limit?: number,
  /** Lets the user select several items. The value is then an array. */
  multiple?: Multiple,
  /** The selected item, controlled. `null` selects nothing. */
  value?: ComboboxInputValue<Item, Multiple> | null,
  /** The initially selected item, uncontrolled. */
  defaultValue?: ComboboxInputValue<Item, Multiple> | null,
  /** Called with the new value and the DOM event that changed it (none when it was changed from code). */
  onValueChange?: (value: ComboboxOutputValue<Item, Multiple>, event: Event | undefined) => void,
  /** The input's text, controlled. */
  inputValue?: string,
  /** The input's initial text, uncontrolled. */
  defaultInputValue?: string,
  /** Called with the input's new text and the DOM event that changed it (none when it was changed from code). */
  onInputValueChange?: (inputValue: string, event: Event | undefined) => void,
  /**
   * Offers a "create" option when the typed text doesn't match any item's label exactly
   * (case-insensitive, trimmed). Choosing it calls this with the text. The option never becomes
   * the value: add the new item to `items` and select it yourself. Style the option through
   * `List`'s `createItem`.
   */
  onCreate?: (query: string) => void,
  /** Turns an object item into the text shown in the input. `{ value, label }` objects use their `label` without it. */
  itemToStringLabel?: (item: Item) => string,
  /** Turns an object item into the text submitted with the form. `{ value, label }` objects use their `value` without it. */
  itemToStringValue?: (item: Item) => string,
  /** Decides whether an item is the selected one, e.g. for objects compared by id. Defaults to `Object.is`. */
  isItemEqualToValue?: (item: Item, value: Item) => boolean,
  open?: boolean,
  defaultOpen?: boolean,
  /** Called with the new state and the DOM event that changed it (none when it was changed from code). */
  onOpenChange?: (open: boolean, event: Event | undefined) => void,
  /** Called after the open or close transition ends. */
  onOpenChangeComplete?: (open: boolean) => void,
  /** Opens the popup when the input is clicked. @default true */
  openOnInputClick?: boolean,
  /** Highlights the first match while typing. */
  autoHighlight?: boolean,
  /**
   * Set to `false` to stop the pointer from highlighting items, so `:hover` and `data-highlighted` can differ.
   * @default true
   */
  highlightItemOnHover?: boolean,
  /** Called when an item is highlighted, or with `undefined` when none is. */
  onItemHighlighted?: (item: Item | undefined, details: { reason: ComboboxHighlightReason, index: number }) => void,
  /** Wraps keyboard navigation from the last item to the first and back. @default true */
  loopFocus?: boolean,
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
  /** The hidden input's `name`. Inside a `BaseFormField`, the field's name is used. */
  name?: string,
  /** The `id` of a `<form>` to submit with, when the combobox isn't inside it. */
  form?: string,
  /** A hint for the browser's autofill. */
  autoComplete?: string,
  id?: string,
  required?: boolean,
  disabled?: boolean,
  /** Shows the value but doesn't let the user change it. */
  readOnly?: boolean,
  /** A ref to the hidden `<input>` that holds the value for the form. */
  inputRef?: Ref<HTMLInputElement>,
  /** Imperative actions, e.g. `actionsRef.current?.close()`. */
  actionsRef?: RefObject<ComboboxActions | null>,
  children?: ReactNode,
};

type ItemToString = ((item: unknown) => string) | undefined;

function isGrouped<Item>(items: ComboboxItems<Item>): items is readonly ComboboxItemGroup<Item>[] {
  const first: unknown = items[0];
  return typeof first === "object" && first !== null && Array.isArray((first as { items?: unknown }).items);
}

function flatten<Item>(items: ComboboxItems<Item>): readonly Item[] {
  return isGrouped(items) ? items.flatMap(group => group.items) : items;
}

function labelOf<Item>(item: Item, itemToStringLabel?: (item: Item) => string) {
  if (itemToStringLabel) return itemToStringLabel(item);
  if (typeof item === "object" && item !== null && "label" in item) return String(item.label);
  return String(item);
}

/** Groups the parts of a combobox and holds its value. Renders no element (only a hidden input for the form). */
const BaseCombobox = <Item, Multiple extends boolean | undefined = false>({
  items,
  filteredItems,
  filter,
  multiple,
  value,
  defaultValue,
  onValueChange,
  inputValue,
  defaultInputValue,
  onInputValueChange,
  onCreate,
  itemToStringLabel,
  itemToStringValue,
  isItemEqualToValue,
  onOpenChange,
  onItemHighlighted,
  locale,
  children,
  ...otherProps
}: BaseComboboxProps<Item, Multiple>) => {
  const [trackedInputValue, setTrackedInputValue] = useState(defaultInputValue ?? "");
  const emptyValue = multiple ? [] as unknown as ComboboxInputValue<Item, Multiple> : null;
  const [internalValue, setInternalValue] = useState(defaultValue ?? emptyValue);
  const query = (inputValue ?? trackedInputValue).trim();

  const option = useMemo(() => {
    if (!onCreate || !query) return null;
    const lowerQuery = query.toLocaleLowerCase();
    const matches = flatten(items ?? []).some(item => (
      labelOf(item, itemToStringLabel).trim().toLocaleLowerCase() === lowerQuery
    ));
    return matches ? null : createOption(query);
  }, [onCreate, query, items, itemToStringLabel]);

  const withOption = (list: ComboboxItems<Item> | undefined): readonly unknown[] | undefined => {
    if (!option) return list;
    const current = list ?? [];
    return isGrouped(current) ? [...current, createGroup(option)] : [...current, option];
  };

  // Only `onCreate` needs the value held here: Base UI would otherwise select the "create" option
  const holdsValue = Boolean(onCreate);
  const currentValue = typeof value !== "undefined" ? value : internalValue;

  const handleValueChange = (next: unknown, event: Event | undefined) => {
    if (onCreate) {
      const created = multiple ? (next as unknown[]).find(isCreateOption) : next;
      if (isCreateOption(created)) {
        onCreate(created.label);
        return;
      }
      if (typeof value === "undefined") setInternalValue(next as typeof internalValue);
    }
    onValueChange?.(next as ComboboxOutputValue<Item, Multiple>, event);
  };

  const wrap = <Args extends unknown[], Result>(
    callback: ((...args: Args) => Result) | undefined,
    onOption: (...args: Args) => Result,
  ) => callback && (option ? (...args: Args) => (args.some(isCreateOption) ? onOption(...args) : callback(...args)) : callback);

  return (
    <ComboboxCreateContext value={option}>
      <Combobox.Root
        {...otherProps as ComponentProps<typeof Combobox.Root>}
        multiple={multiple}
        locale={locale}
        items={withOption(items)}
        filteredItems={filteredItems && withOption(filteredItems)}
        filter={filter === null ? null : wrap(filter as (item: unknown, query: string) => boolean, () => true)}
        itemToStringLabel={wrap(itemToStringLabel as ItemToString, item => (item as CreateOption).label)}
        itemToStringValue={wrap(itemToStringValue as ItemToString, item => (item as CreateOption).value)}
        isItemEqualToValue={wrap(isItemEqualToValue as ((a: unknown, b: unknown) => boolean) | undefined, (a, b) => a === b)}
        value={holdsValue ? currentValue : value}
        defaultValue={holdsValue ? undefined : defaultValue}
        onValueChange={(next, details) => handleValueChange(next, details.event)}
        inputValue={inputValue}
        defaultInputValue={defaultInputValue}
        onInputValueChange={(next, details) => {
          setTrackedInputValue(next);
          onInputValueChange?.(next, details.event);
        }}
        onOpenChange={onOpenChange && ((open, details) => onOpenChange(open, details.event))}
        onItemHighlighted={onItemHighlighted && ((item, details) => (
          onItemHighlighted(isCreateOption(item) ? undefined : item as Item, { reason: details.reason, index: details.index })
        ))}
      >
        {children}
      </Combobox.Root>
    </ComboboxCreateContext>
  );
};

export default Object.assign(BaseCombobox, {
  Label: BaseComboboxLabel,
  InputGroup: BaseComboboxInputGroup,
  Input: BaseAutocompleteInput,
  Trigger: BaseComboboxTrigger,
  Icon: BaseAutocompleteIcon,
  Clear: BaseComboboxClear,
  Value: BaseComboboxValue,
  Chips: BaseComboboxChips,
  Chip: BaseComboboxChip,
  ChipRemove: BaseComboboxChipRemove,
  Popup: BaseAutocompletePopup,
  Status: BaseAutocompleteStatus,
  Empty: BaseAutocompleteEmpty,
  List: BaseComboboxList,
  Row: BaseAutocompleteRow,
  Item: BaseComboboxItem,
  ItemIndicator: BaseComboboxItemIndicator,
  CreateItem: BaseComboboxCreateItem,
  Separator: BaseComboboxSeparator,
  Group: BaseAutocompleteGroup,
  GroupLabel: BaseAutocompleteGroupLabel,
  Collection: BaseAutocompleteCollection,
});
