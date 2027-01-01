/** The cursor of a clickable form control: a pointer, unless it's disabled or read-only. */
export const clickableCursor = "cursor-pointer data-disabled:cursor-default data-readonly:cursor-default";

/** The same for a `<label>` around a control, since clicking its text works too. */
export const clickableLabelCursor = "cursor-pointer has-data-disabled:cursor-default has-data-readonly:cursor-default";
