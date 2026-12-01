"use client";
import { Combobox } from "@base-ui/react/combobox";
import { cn } from "cn";
import { type ComponentProps, Fragment, type ReactNode } from "react";
import BaseComboboxCreateItem from "./BaseComboboxCreateItem";
import { isCreateGroup, isCreateOption } from "./comboboxCreate";
import type { RenderProp } from "../../utils/render";

export type ComboboxListState = {
  /** Whether no item matches. */
  empty: boolean,
};

type BaseComboboxListProps<Item> = Omit<ComponentProps<"div">, "children"> & {
  render?: RenderProp<"div", ComboboxListState>,
  /** The items, or a function that renders each filtered item (or group) of `BaseCombobox`'s `items`. */
  children?: ReactNode | ((item: Item, index: number) => ReactNode),
  /**
   * The "create" option, shown last while `BaseCombobox` has `onCreate` and the typed text matches no item.
   * Usually a styled `BaseCombobox.CreateItem`. Needs function `children`. @default <BaseCombobox.CreateItem />
   */
  createItem?: ReactNode,
};

const createKey = "@@base-combobox-create";

/** The scrollable list of items. Renders a `<div>`, with `data-empty` when no item matches. */
const BaseComboboxList = <Item,>({
  createItem = <BaseComboboxCreateItem />,
  children,
  className,
  ...otherProps
}: BaseComboboxListProps<Item>) => (
  <Combobox.List
    {...otherProps}
    className={cn("min-h-0 flex-1 overflow-y-auto overscroll-contain outline-none", className)}
  >
    {typeof children === "function" ? (item: unknown, index: number) => {
      if (isCreateGroup(item)) return <Combobox.Group key={createKey} items={item.items}>{createItem}</Combobox.Group>;
      if (isCreateOption(item)) return <Fragment key={createKey}>{createItem}</Fragment>;
      return children(item as Item, index);
    } : children}
  </Combobox.List>
);

export default BaseComboboxList;
