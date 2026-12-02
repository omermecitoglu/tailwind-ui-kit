"use client";
import { Progress } from "@base-ui/react/progress";
import { cn } from "cn";
import BaseProgressIndicator from "./BaseProgressIndicator";
import BaseProgressLabel from "./BaseProgressLabel";
import BaseProgressTrack from "./BaseProgressTrack";
import BaseProgressValue from "./BaseProgressValue";
import type { BarSize } from "./barStyles";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps, ReactNode } from "react";

/** Where the task is: no known value yet, under way, or done. */
export type ProgressStatus = "indeterminate" | "progressing" | "complete";

export type ProgressState = {
  status: ProgressStatus,
};

type BaseProgressProps = Omit<ComponentProps<"div">, "children"> & {
  render?: RenderProp<"div", ProgressState>,
  /** The current value. `null` makes the progress bar indeterminate. */
  value: number | null,
  /** @default 0 */
  min?: number,
  /** @default 100 */
  max?: number,
  /** How the value is formatted. Without it, the value is shown as a percentage of the range. */
  format?: Intl.NumberFormatOptions,
  /** The locale used to format the value. Defaults to the user's runtime locale. */
  locale?: Intl.LocalesArgument,
  /** Text that screen readers announce for the value, built from the formatted value. */
  getAriaValueText?: (formattedValue: string, value: number | null) => string,
  /** The progress bar's visible name. It labels the progress bar for assistive technology. */
  label?: ReactNode,
  /** Classes for the label `<span>`. */
  labelClassName?: string,
  renderLabel?: RenderProp<"span", ProgressState>,
  /**
   * Shows the value as text next to the label. A function shows something else, e.g. `"3 of 10 files"`.
   * Both arguments are `null` while indeterminate.
   */
  showValue?: boolean | ((formattedValue: string | null, value: number | null) => ReactNode),
  /** Classes for the value `<span>`. */
  valueClassName?: string,
  renderValue?: RenderProp<"span", ProgressState>,
  /** The track's height. */
  size?: BarSize,
  /** Classes for the track `<div>`. */
  trackClassName?: string,
  renderTrack?: RenderProp<"div", ProgressState>,
  /** Classes for the indicator `<div>`, the filled part of the track. */
  indicatorClassName?: string,
  renderIndicator?: RenderProp<"div", ProgressState>,
  /**
   * Lays out the progress bar's parts yourself (`BaseProgress.Label`, `.Track`, `.Indicator`, `.Value`).
   * When given, the built-in label, value and track aren't rendered.
   */
  children?: ReactNode,
};

/**
 * Shows the completion of a long-running task, like an upload.
 * Renders a `<div>` with `role="progressbar"`: the label and the value on top, the track below.
 */
const BaseProgress = ({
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
}: BaseProgressProps) => (
  <Progress.Root
    {...otherProps}
    className={cn("flex flex-wrap items-center gap-x-2 gap-y-1", className)}
  >
    {children ?? (
      <>
        {typeof label !== "undefined" && (
          <BaseProgressLabel render={renderLabel} className={cn("grow", labelClassName)}>
            {label}
          </BaseProgressLabel>
        )}
        {showValue !== false && (
          <BaseProgressValue render={renderValue} className={cn("ms-auto", "tabular-nums", valueClassName)}>
            {typeof showValue === "function" ? showValue : undefined}
          </BaseProgressValue>
        )}
        <BaseProgressTrack size={size} render={renderTrack} className={trackClassName}>
          <BaseProgressIndicator render={renderIndicator} className={indicatorClassName} />
        </BaseProgressTrack>
      </>
    )}
  </Progress.Root>
);

export default Object.assign(BaseProgress, {
  Label: BaseProgressLabel,
  Track: BaseProgressTrack,
  Indicator: BaseProgressIndicator,
  Value: BaseProgressValue,
});
