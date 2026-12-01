"use client";
import { Dialog } from "@base-ui/react/dialog";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

type BaseDialogDescriptionProps = ComponentProps<"p"> & {
  render?: RenderProp<"p">,
};

/** A paragraph that describes the dialog to assistive technology. Renders a `<p>`. */
const BaseDialogDescription = (props: BaseDialogDescriptionProps) => <Dialog.Description {...props} />;

export default BaseDialogDescription;
