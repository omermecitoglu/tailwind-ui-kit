import highlightOutline from "../../utils/highlightOutline";

/** Layout shared by every menu item (`Item`, `LinkItem`, `SubmenuTrigger`, `CheckboxItem`, `RadioItem`). */
export const menuItemClassNames = [
  "flex",
  "cursor-default",
  "items-center",
  "gap-2",
  "px-3",
  "py-1.5",
  "text-sm",
  ...highlightOutline,
  "select-none",
  "data-disabled:pointer-events-none",
  "data-disabled:opacity-50",
];

/** Checkbox and radio items put their indicator in a first column, so labels line up whether it's shown or not. */
export const menuIndicatorItemClassNames = [
  "grid",
  "grid-cols-[1rem_1fr]",
];

export const menuIndicatorClassNames = [
  "col-start-1",
  "row-start-1",
  "flex",
  "size-4",
  "items-center",
  "justify-center",
];

export const menuIndicatorLabelClassNames = [
  "col-start-2",
  "row-start-1",
];
