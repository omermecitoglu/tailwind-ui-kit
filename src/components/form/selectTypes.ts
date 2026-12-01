import type { FieldState } from "./BaseFormField";
import type { AutocompleteAlign, AutocompleteInteractionType, AutocompleteSide } from "./autocompleteTypes";

/** The side of the trigger the popup is placed on. */
export type SelectSide = AutocompleteSide;

/** How the popup is aligned along its side. */
export type SelectAlign = AutocompleteAlign;

/** How the popup was opened or closed. Empty when it's unknown (e.g. opened from code). */
export type SelectInteractionType = AutocompleteInteractionType;

/** State of the trigger. */
export type SelectTriggerState = FieldState & {
  open: boolean,
  readOnly: boolean,
  /** The side the popup is placed on, `null` while it's closed. */
  popupSide: SelectSide | null,
  /** The selected value (an array with `multiple`), `null` when nothing is selected. */
  value: unknown,
  /** Whether nothing is selected, so the placeholder shows. */
  placeholder: boolean,
};

/** State of the scroll arrows. */
export type SelectScrollArrowState = {
  direction: "up" | "down",
  /** Whether the list can scroll in the arrow's direction. */
  visible: boolean,
  /** The side the popup is placed on, `"none"` over the trigger. */
  side: SelectSide | "none",
};
