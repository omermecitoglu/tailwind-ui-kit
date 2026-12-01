import { cn } from "cn";
import { type RenderProp, mergeProps, useRender } from "../../utils/render";
import type { ComponentProps } from "react";

type DialogBackdropProps = ComponentProps<"div"> & {
  render?: RenderProp<"div">,
};

const DialogBackdrop = ({ render, ...otherProps }: DialogBackdropProps) => useRender({
  defaultTagName: "div",
  render,
  props: mergeProps<"div">({
    className: cn(
      "fixed",
      "inset-0",
      "min-h-dvh",
      "bg-black",
      "opacity-20",
      "transition-all",
      "duration-150",
      "data-[ending-style]:opacity-0",
      "data-[starting-style]:opacity-0",
      "dark:opacity-70",
      "supports-[-webkit-touch-callout:none]:absolute",
    ),
  }, otherProps),
});

export default DialogBackdrop;
