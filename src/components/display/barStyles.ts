import { cn } from "cn";

export type BarSize = "lg" | "md" | "sm" | "xs";

/** Classes for the track of a horizontal bar (Meter, Progress): the full range. */
export function barTrackClassName(size: BarSize) {
  return cn({
    "h-3": size === "lg",
    "h-2": size === "md",
    "h-1.5": size === "sm",
    "h-1": size === "xs",
  }, [
    "relative",
    "block",
    "w-full",
    "overflow-hidden",
    "rounded-full",
  ]);
}

/** Classes for the filled part of a bar. Base UI sets its width (and height) inline. */
export const barIndicatorClassName = cn(
  "block",
  "h-full",
  "transition-[width]",
  "duration-500",
  "ease-out",
  "motion-reduce:transition-none",
);
