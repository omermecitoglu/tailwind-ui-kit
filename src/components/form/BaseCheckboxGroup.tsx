"use client";
import { CheckboxGroup } from "@base-ui/react/checkbox-group";
import { Field } from "@base-ui/react/field";
import { cn } from "cn";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

export type CheckboxGroupState = {
  disabled: boolean,
};

type BaseCheckboxGroupProps = Omit<ComponentProps<"div">, "onChange" | "defaultValue"> & {
  render?: RenderProp<"div", CheckboxGroupState>,
  /**
   * Submitted name of every checkbox in the group.
   * Each checked box adds its own `value` under this name, so the server gets them all with `formData.getAll(name)`.
   */
  name?: string,
  /** The `value`s of the checked boxes, when controlled. */
  value?: string[],
  /** The `value`s of the boxes checked at first. */
  defaultValue?: string[],
  /** Called with the new list of checked `value`s and the DOM event that changed it. */
  onValueChange?: (value: string[], event: Event) => void,
  /** Every child `value`. Needed by a parent ("select all") checkbox. */
  allValues?: string[],
  disabled?: boolean,
};

const BaseCheckboxGroup = ({
  name,
  onValueChange,
  className,
  ...otherProps
}: BaseCheckboxGroupProps) => {
  const group = (
    <CheckboxGroup
      {...otherProps}
      onValueChange={onValueChange && ((value, details) => onValueChange(value, details.event))}
      className={cn("flex flex-col gap-2", className)}
    />
  );
  if (!name) return group;
  // Checkboxes take their name from the surrounding field, so the group's `name` reaches all of them.
  // `contents` keeps the wrapper out of the layout.
  return (
    <Field.Root name={name} className="contents">
      {group}
    </Field.Root>
  );
};

export default BaseCheckboxGroup;
