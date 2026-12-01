"use client";
import { Meter } from "@base-ui/react/meter";
import { cn } from "cn";
import BaseMeterIndicator from "./BaseMeterIndicator";
import BaseMeterLabel from "./BaseMeterLabel";
import BaseMeterTrack from "./BaseMeterTrack";
import BaseMeterValue from "./BaseMeterValue";
import type { BarSize } from "./barStyles";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps, ReactNode } from "react";

/** The meter has no state of its own yet. Render functions get an empty object. */
export type MeterState = object;

type BaseMeterProps = Omit<ComponentProps<"div">, "children"> & {
  render?: RenderProp<"div", MeterState>,
  /** The current value. It is clamped to `min`…`max`. */
  value: number,
  /** @default 0 */
  min?: number,
  /** @default 100 */
  max?: number,
  /** How the value is formatted. Without it, the value is shown as a percentage of the range. */
  format?: Intl.NumberFormatOptions,
  /** The locale used to format the value. Defaults to the user's runtime locale. */
  locale?: Intl.LocalesArgument,
  /** Text that screen readers announce for the value, built from the formatted value. */
  getAriaValueText?: (formattedValue: string, value: number) => string,
  /** The meter's visible name. It labels the meter for assistive technology. */
  label?: ReactNode,
  /** Classes for the label `<span>`. */
  labelClassName?: string,
  renderLabel?: RenderProp<"span", MeterState>,
  /** Shows the value as text next to the label. A function shows something else, e.g. `"3 of 10 GB"`. */
  showValue?: boolean | ((formattedValue: string, value: number) => ReactNode),
  /** Classes for the value `<span>`. */
  valueClassName?: string,
  renderValue?: RenderProp<"span", MeterState>,
  /** The track's height. */
  size?: BarSize,
  /** Classes for the track `<div>`. */
  trackClassName?: string,
  renderTrack?: RenderProp<"div", MeterState>,
  /** Classes for the indicator `<div>`, the filled part of the track. */
  indicatorClassName?: string,
  renderIndicator?: RenderProp<"div", MeterState>,
  /**
   * Lays out the meter's parts yourself (`BaseMeter.Label`, `.Track`, `.Indicator`, `.Value`).
   * When given, the built-in label, value and track aren't rendered.
   */
  children?: ReactNode,
};

/**
 * A graphical display of a numeric value within a known range, like disk usage or battery level.
 * Renders a `<div>` with `role="meter"`: the label and the value on top, the track below.
 */
const BaseMeter = ({
  label,
  labelClassName,
  renderLabel,
  showValue = false,
  valueClassName,
  renderValue,
  size = "md",
  trackClassName,
  renderTrack,
  indicatorClassName,
  renderIndicator,
  className,
  children,
  ...otherProps
}: BaseMeterProps) => (
  <Meter.Root
    {...otherProps}
    className={cn("flex flex-wrap items-center gap-x-2 gap-y-1", className)}
  >
    {children ?? (
      <>
        {typeof label !== "undefined" && (
          <BaseMeterLabel render={renderLabel} className={cn("grow", labelClassName)}>
            {label}
          </BaseMeterLabel>
        )}
        {showValue !== false && (
          <BaseMeterValue render={renderValue} className={cn("ms-auto", "tabular-nums", valueClassName)}>
            {typeof showValue === "function" ? showValue : undefined}
          </BaseMeterValue>
        )}
        <BaseMeterTrack size={size} render={renderTrack} className={trackClassName}>
          <BaseMeterIndicator render={renderIndicator} className={indicatorClassName} />
        </BaseMeterTrack>
      </>
    )}
  </Meter.Root>
);

export default Object.assign(BaseMeter, {
  Label: BaseMeterLabel,
  Track: BaseMeterTrack,
  Indicator: BaseMeterIndicator,
  Value: BaseMeterValue,
});
