"use client";
import { Fieldset } from "@base-ui/react/fieldset";
import { cn } from "cn";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps, ReactNode } from "react";

export type FieldsetState = {
  disabled: boolean,
};

type BaseFieldsetProps = ComponentProps<"fieldset"> & {
  render?: RenderProp<"fieldset", FieldsetState>,
  /** The fieldset's caption, rendered before the children. It labels the fieldset for assistive technology. */
  legend?: ReactNode,
  /** Classes for the legend. */
  legendClassName?: string,
  /** Render another element for the legend. It stays linked to the fieldset through `aria-labelledby`. */
  renderLegend?: RenderProp<"div", FieldsetState>,
  /** Disables every control inside, including the ones in a `BaseFormField`. */
  disabled?: boolean,
};

/**
 * A `<fieldset>` that groups related controls under a stylable legend.
 */
const BaseFieldset = ({
  legend,
  legendClassName,
  renderLegend,
  className,
  children,
  ...otherProps
}: BaseFieldsetProps) => (
  <Fieldset.Root
    {...otherProps}
    // A fieldset grows to its content's min width by default, which breaks shrinking layouts
    className={cn("flex min-w-0 flex-col gap-3", className)}
  >
    {typeof legend !== "undefined" && (
      <Fieldset.Legend render={renderLegend} className={cn("font-semibold", legendClassName)}>
        {legend}
      </Fieldset.Legend>
    )}
    {children}
  </Fieldset.Root>
);

export default BaseFieldset;
