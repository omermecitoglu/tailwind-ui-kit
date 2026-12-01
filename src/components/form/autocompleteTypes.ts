import type { FieldState } from "./BaseFormField";

/** The side of the input the popup is placed on. */
export type AutocompleteSide = "top" | "bottom" | "left" | "right" | "inline-end" | "inline-start";

/** How the popup is aligned along its side. */
export type AutocompleteAlign = "start" | "center" | "end";

/** State of the input, the input group and the trigger. */
export type AutocompleteInputState = FieldState & {
  open: boolean,
  readOnly: boolean,
  /** The side the popup is placed on, `null` while it's closed. */
  popupSide: AutocompleteSide | null,
  /** Whether no item matches. */
  listEmpty: boolean,
};

/** How the popup was opened or closed. Empty when it's unknown (e.g. opened from code). */
export type AutocompleteInteractionType = "mouse" | "touch" | "pen" | "keyboard" | "";
