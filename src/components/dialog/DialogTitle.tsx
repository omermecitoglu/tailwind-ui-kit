import { cn } from "cn";
import { type RenderProp, mergeProps, useRender } from "../../utils/render";
import type { ComponentProps } from "react";

type DialogTitleProps = ComponentProps<"h2"> & {
  render?: RenderProp<"h2">,
};

const DialogTitle = ({ render, ...otherProps }: DialogTitleProps) => useRender({
  defaultTagName: "h2",
  render,
  props: mergeProps<"h2">({
    className: cn(
      "-mt-1.5",
      "mb-1",
      "text-xl",
      "font-semibold",
    ),
  }, otherProps),
});

export default DialogTitle;
