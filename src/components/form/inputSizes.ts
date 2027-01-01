/** The text input sizes, shared by every input-like control so they line up in a form. */
export type InputSize = "lg" | "md" | "sm" | "xs";

/** Height, padding and text size of a text input, for `cn`. */
export function inputSizeClasses(size: InputSize) {
  return {
    "h-12 px-5 text-base": size === "lg",
    "h-9 px-3 text-sm": size === "md",
    "h-8 px-2.5 text-sm": size === "sm",
    "h-7 px-2 text-xs": size === "xs",
  };
}

/** The colorless base of a text input: corners, a hidden focus outline and color transitions. */
export const inputBaseClasses = [
  "rounded-md",
  "outline-2",
  "outline-offset-2",
  "outline-transparent",
  "transition-colors",
  // The browser's own clear button in `type="search"` (Chromium and Safari)
  "[&::-webkit-search-cancel-button]:cursor-pointer",
];
