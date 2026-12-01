import { cn } from "cn";
import type { InputSize } from "./inputSizes";

/** Classes for an increment or decrement button: a square as tall as an input of the same size. */
export function numberFieldButtonClassName(size: InputSize) {
  return cn({
    "size-12 text-base": size === "lg",
    "size-9 text-sm": size === "md",
    "size-8 text-sm": size === "sm",
    "size-7 text-xs": size === "xs",
  }, [
    "flex",
    "shrink-0",
    "items-center",
    "justify-center",
    "rounded-md",
    "outline-2",
    "outline-offset-2",
    "outline-transparent",
    "transition-colors",
    "select-none",
    "cursor-pointer",
    "data-disabled:cursor-not-allowed",
    "data-readonly:cursor-default",
  ]);
}
