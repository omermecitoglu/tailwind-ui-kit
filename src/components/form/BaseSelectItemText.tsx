"use client";
import { Select } from "@base-ui/react/select";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

type BaseSelectItemTextProps = ComponentProps<"div"> & {
  render?: RenderProp<"div">,
};

/** The item's text. Over the trigger (`alignItemWithTrigger`), it's lined up with the value. Renders a `<div>`. */
const BaseSelectItemText = (props: BaseSelectItemTextProps) => (
  <Select.ItemText {...props} />
);

export default BaseSelectItemText;
