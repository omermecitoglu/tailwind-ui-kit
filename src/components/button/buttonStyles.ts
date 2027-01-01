import { cn } from "cn";
import colorTransition from "../../utils/colorTransition";

export type ButtonSize = "lg" | "md" | "sm" | "xs";

/** Layout, size, focus ring and cursor shared by every button-like component (`BaseButton`, `BaseToggle`). */
export function buttonClassName(size: ButtonSize, iconOnly: boolean, className?: string) {
  return cn({
    // Size
    "h-12 text-base leading-7 gap-3": size === "lg",
    "h-9 text-sm leading-6 gap-3": size === "md",
    "h-8 text-sm leading-5 gap-1.5": size === "sm",
    "h-7 text-xs leading-4 gap-1": size === "xs",
    // Side padding, or a square for icon-only buttons
    "px-5": size === "lg" && !iconOnly,
    "px-4": size === "md" && !iconOnly,
    "px-3": size === "sm" && !iconOnly,
    "px-2": size === "xs" && !iconOnly,
    "aspect-square px-0": iconOnly,
  }, [
    // Base
    "relative",
    "flex items-center justify-center",
    "rounded-md",
    "font-medium",
    "select-none",
    "outline-0",
    colorTransition,

    // Focus
    "focus-visible:outline-2",
    "focus-visible:outline-offset-2",

    // Cursor
    "cursor-pointer",
    "data-disabled:cursor-default",
  ], className);
}
