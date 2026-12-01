"use client";
import { Dialog } from "@base-ui/react/dialog";
import { cn } from "cn";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

type BaseDialogTitleProps = ComponentProps<"h2"> & {
  render?: RenderProp<"h2">,
};

/** The dialog's heading, which also names the dialog. Renders an `<h2>`. */
const BaseDialogTitle = ({ className, ...otherProps }: BaseDialogTitleProps) => (
  <Dialog.Title
    {...otherProps}
    className={cn(
      "-mt-1.5",
      "mb-1",
      "text-xl",
      "font-semibold",
      className,
    )}
  />
);

export default BaseDialogTitle;
