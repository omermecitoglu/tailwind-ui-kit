import { cn } from "cn";

export type SeparatorOrientation = "horizontal" | "vertical";

/** The size of a `1px` separator line, shared by `BaseSeparator` and `BaseToolbar.Separator`. */
export function separatorClassName(orientation: SeparatorOrientation, className?: string) {
  // Plain utilities (not `data-[orientation=…]:` variants) so the consumer's `className` can override the size
  return cn("shrink-0", {
    "h-px w-full": orientation === "horizontal",
    "w-px self-stretch": orientation === "vertical",
  }, className);
}
