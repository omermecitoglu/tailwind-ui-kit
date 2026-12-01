import { cn } from "cn";

export type SliderSize = "lg" | "md" | "sm" | "xs";

/** Classes for the slider's track: its thickness across the orientation, and the full length along it. */
export function sliderTrackClassName(size: SliderSize) {
  return cn({
    "data-[orientation=horizontal]:h-2 data-[orientation=vertical]:w-2": size === "lg",
    "data-[orientation=horizontal]:h-1.5 data-[orientation=vertical]:w-1.5": size === "md",
    "data-[orientation=horizontal]:h-1 data-[orientation=vertical]:w-1": size === "sm",
    "data-[orientation=horizontal]:h-0.5 data-[orientation=vertical]:w-0.5": size === "xs",
  }, [
    "rounded-full",
    "select-none",
    "data-[orientation=horizontal]:w-full",
    "data-[orientation=vertical]:h-full",
  ]);
}

/** Classes for a thumb. Base UI positions it inline. */
export function sliderThumbClassName(size: SliderSize) {
  return cn({
    "size-5": size === "lg",
    "size-4": size === "md",
    "size-3.5": size === "sm",
    "size-3": size === "xs",
  }, [
    "rounded-full",
    "select-none",
    "outline-offset-2",
    "has-focus-visible:outline-2",
    "data-disabled:cursor-not-allowed",
  ]);
}
