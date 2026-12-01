"use client";
import { ToggleGroup } from "@base-ui/react/toggle-group";
import { cn } from "cn";
import { type ComponentProps } from "react";
import type { RenderProp } from "../../utils/render";

export type ToggleGroupState = {
  disabled: boolean,
  multiple: boolean,
  orientation: "horizontal" | "vertical",
};

type BaseToggleGroupProps = Omit<ComponentProps<"div">, "defaultValue" | "onChange"> & {
  render?: RenderProp<"div", ToggleGroupState>,
  /** The `value`s of the pressed toggles, when controlled. */
  value?: readonly string[],
  /** The `value`s of the toggles pressed at first. */
  defaultValue?: readonly string[],
  /** Called with the `value`s of the pressed toggles and the DOM event that changed them. */
  onValueChange?: (value: string[], event: Event) => void,
  /** Lets several toggles be pressed at once. Otherwise pressing one releases the others. */
  multiple?: boolean,
  /** Disables every toggle in the group. */
  disabled?: boolean,
  /** The direction of the arrow keys that move focus, and of the layout. */
  orientation?: "horizontal" | "vertical",
  /** Moves focus from the last toggle back to the first with the arrow keys (and the other way). */
  loopFocus?: boolean,
};

const BaseToggleGroup = ({
  onValueChange,
  className,
  ...otherProps
}: BaseToggleGroupProps) => (
  <ToggleGroup<string>
    {...otherProps}
    onValueChange={onValueChange && ((value, details) => onValueChange(value, details.event))}
    className={cn("flex data-[orientation=vertical]:flex-col", className)}
  />
);

export default BaseToggleGroup;
