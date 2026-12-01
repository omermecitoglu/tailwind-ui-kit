"use client";
import { Select } from "@base-ui/react/select";
import BaseSelectGroup from "./BaseSelectGroup";
import BaseSelectGroupLabel from "./BaseSelectGroupLabel";
import BaseSelectIcon from "./BaseSelectIcon";
import BaseSelectItem from "./BaseSelectItem";
import BaseSelectItemIndicator from "./BaseSelectItemIndicator";
import BaseSelectItemText from "./BaseSelectItemText";
import BaseSelectLabel from "./BaseSelectLabel";
import BaseSelectList from "./BaseSelectList";
import BaseSelectPopup from "./BaseSelectPopup";
import BaseSelectScrollDownArrow from "./BaseSelectScrollDownArrow";
import BaseSelectScrollUpArrow from "./BaseSelectScrollUpArrow";
import BaseSelectSeparator from "./BaseSelectSeparator";
import BaseSelectTrigger from "./BaseSelectTrigger";
import BaseSelectValue from "./BaseSelectValue";
import type { ComponentProps, ReactNode, Ref, RefObject } from "react";

/** An item in `items`: its value and the label shown for it. */
export type SelectLabeledItem<Value = unknown> = {
  value: Value,
  label: ReactNode,
};

/** A group of items in `items`: any object with an `items` array, e.g. `{ label: "Fruits", items: [...] }`. */
export type SelectItemGroup<Item = SelectLabeledItem> = {
  items: readonly Item[],
};

/** Imperative actions, through `actionsRef`. */
export type SelectActions = {
  /** Closes the popup. */
  close: () => void,
};

type SelectInputValue<Value, Multiple extends boolean | undefined> = Multiple extends true ? readonly Value[] : Value;
type SelectOutputValue<Value, Multiple extends boolean | undefined> = Multiple extends true ? Value[] : Value | null;

type BaseSelectProps<Value, Multiple extends boolean | undefined = false> = {
  /** Lets the user select several items. The value is then an array. */
  multiple?: Multiple,
  /** The selected value, controlled. `null` selects nothing. */
  value?: SelectInputValue<Value, Multiple> | null,
  /** The initially selected value, uncontrolled. */
  defaultValue?: SelectInputValue<Value, Multiple> | null,
  /** Called with the new value and the DOM event that changed it (none when it was changed from code). */
  onValueChange?: (value: SelectOutputValue<Value, Multiple>, event: Event | undefined) => void,
  /**
   * The items' labels, so `Value` can show the selected item's label instead of its value before the popup
   * has ever opened. A `{ value: label }` record, `{ value, label }` objects, or groups of them.
   */
  items?: Record<string, ReactNode> | readonly SelectLabeledItem[] | readonly SelectItemGroup[],
  /** Turns an object value into the text shown by `Value`. `{ value, label }` objects use their `label` without it. */
  itemToStringLabel?: (value: Value) => string,
  /** Turns an object value into the text submitted with the form. `{ value, label }` objects use their `value` without it. */
  itemToStringValue?: (value: Value) => string,
  /** Decides whether an item's value is the selected one, e.g. for objects compared by id. Defaults to `Object.is`. */
  isItemEqualToValue?: (itemValue: Value, value: Value) => boolean,
  open?: boolean,
  defaultOpen?: boolean,
  /** Called with the new state and the DOM event that changed it (none when it was changed from code). */
  onOpenChange?: (open: boolean, event: Event | undefined) => void,
  /** Called after the open or close transition ends. */
  onOpenChangeComplete?: (open: boolean) => void,
  /** Locks page scroll and blocks outside pointer input while open. @default true */
  modal?: boolean,
  /**
   * Set to `false` to stop the pointer from highlighting items, so `:hover` and `data-highlighted` can differ.
   * @default true
   */
  highlightItemOnHover?: boolean,
  /** The hidden input's `name`. Inside a `BaseFormField`, the field's name is used. */
  name?: string,
  /** The `id` of a `<form>` to submit with, when the select isn't inside it. */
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
  actionsRef?: RefObject<SelectActions | null>,
  children?: ReactNode,
};

/** Groups the parts of a select and holds its value. Renders no element (only a hidden input for the form). */
const BaseSelect = <Value, Multiple extends boolean | undefined = false>({
  onValueChange,
  onOpenChange,
  ...otherProps
}: BaseSelectProps<Value, Multiple>) => (
  <Select.Root<Value, Multiple>
    {...otherProps as ComponentProps<typeof Select.Root<Value, Multiple>>}
    onValueChange={onValueChange && ((value, details) => (
      onValueChange(value as SelectOutputValue<Value, Multiple>, details.event)
    ))}
    onOpenChange={onOpenChange && ((open, details) => onOpenChange(open, details.event))}
  />
);

export default Object.assign(BaseSelect, {
  Label: BaseSelectLabel,
  Trigger: BaseSelectTrigger,
  Value: BaseSelectValue,
  Icon: BaseSelectIcon,
  Popup: BaseSelectPopup,
  ScrollUpArrow: BaseSelectScrollUpArrow,
  ScrollDownArrow: BaseSelectScrollDownArrow,
  List: BaseSelectList,
  Item: BaseSelectItem,
  ItemText: BaseSelectItemText,
  ItemIndicator: BaseSelectItemIndicator,
  Group: BaseSelectGroup,
  GroupLabel: BaseSelectGroupLabel,
  Separator: BaseSelectSeparator,
});
