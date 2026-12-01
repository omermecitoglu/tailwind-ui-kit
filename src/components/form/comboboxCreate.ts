import { createContext } from "react";

const createMarker = Symbol("BaseCombobox.create");

/** The "create" option `BaseCombobox` adds to its items for `onCreate`. Internal: apps never see it. */
export type CreateOption = {
  readonly [createMarker]: true,
  readonly value: string,
  readonly label: string,
};

/** The group holding the "create" option when the items are grouped. */
export type CreateGroup = {
  readonly [createMarker]: true,
  readonly items: readonly [CreateOption],
};

export function createOption(query: string): CreateOption {
  return { [createMarker]: true, value: query, label: query };
}

export function createGroup(option: CreateOption): CreateGroup {
  return { [createMarker]: true, items: [option] };
}

function isMarked(item: unknown): item is CreateOption | CreateGroup {
  return typeof item === "object" && item !== null && createMarker in item;
}

export function isCreateOption(item: unknown): item is CreateOption {
  return isMarked(item) && !("items" in item);
}

export function isCreateGroup(item: unknown): item is CreateGroup {
  return isMarked(item) && "items" in item;
}

/** The current "create" option, or `null` while it isn't offered. */
export const ComboboxCreateContext = createContext<CreateOption | null>(null);
