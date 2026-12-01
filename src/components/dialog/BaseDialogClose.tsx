"use client";
import { Dialog } from "@base-ui/react/dialog";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

export type DialogCloseState = {
  disabled: boolean,
};

type BaseDialogCloseProps = ComponentProps<"button"> & {
  render?: RenderProp<"button", DialogCloseState>,
  /** Set to `false` when `render` doesn't render a `<button>`. */
  nativeButton?: boolean,
};

/** A button that closes the dialog. Renders a `<button>`. */
const BaseDialogClose = (props: BaseDialogCloseProps) => <Dialog.Close {...props} />;

export default BaseDialogClose;
