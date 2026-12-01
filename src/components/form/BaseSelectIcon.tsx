"use client";
import { Select } from "@base-ui/react/select";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

export type SelectIconState = {
  open: boolean,
};

type BaseSelectIconProps = ComponentProps<"span"> & {
  render?: RenderProp<"span", SelectIconState>,
};

/**
 * A decorative icon in the trigger (e.g. a chevron), hidden from assistive technology. Renders a `<span>`,
 * with `data-popup-open` while the popup is open. Bring your own icon as children.
 */
const BaseSelectIcon = (props: BaseSelectIconProps) => (
  <Select.Icon {...props} />
);

export default BaseSelectIcon;
