"use client";
import { Slider } from "@base-ui/react/slider";
import { cn } from "cn";
import BaseSliderControl from "./BaseSliderControl";
import BaseSliderIndicator from "./BaseSliderIndicator";
import BaseSliderLabel from "./BaseSliderLabel";
import BaseSliderThumb from "./BaseSliderThumb";
import BaseSliderTrack from "./BaseSliderTrack";
import BaseSliderValue from "./BaseSliderValue";
import type { SliderSize } from "./sliderStyles";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps, ReactNode } from "react";

export type { SliderSize } from "./sliderStyles";

export type SliderOrientation = "horizontal" | "vertical";

/** The state every slider part gets in its render function. */
export type SliderState = {
  /** The values, one per thumb. */
  values: readonly number[],
  min: number,
  max: number,
  step: number,
  orientation: SliderOrientation,
  disabled: boolean,
  /** A thumb is being dragged. */
  dragging: boolean,
  /** The index of the focused or dragged thumb, `-1` when none is. */
  activeThumbIndex: number,
  /** The slider has lost focus at least once (inside a `BaseFormField`). */
  touched: boolean,
  /** The value differs from the initial one (inside a `BaseFormField`). */
  dirty: boolean,
  /** `null` until the field is validated (inside a `BaseFormField`). */
  valid: boolean | null,
  /** A thumb has focus (inside a `BaseFormField`). */
  focused: boolean,
};

/** A single value is a `number`, a range (one value per thumb) an array of numbers. */
type SliderChangedValue<Value> = Value extends number ? number : Value;

type BaseSliderProps<Value extends number | readonly number[]> = Omit<
  ComponentProps<"div">,
  "children" | "defaultValue" | "onChange"
> & {
  render?: RenderProp<"div", SliderState>,
  /** The value, controlled. An array makes a range slider with one thumb per value. */
  value?: Value,
  /** The initial value, uncontrolled. An array makes a range slider with one thumb per value. */
  defaultValue?: Value,
  /** Called with the new value and the DOM event that changed it, on every move. */
  onValueChange?: (value: SliderChangedValue<Value>, event: Event) => void,
  /** Called with the final value when the user releases the thumb or finishes a key press. */
  onValueCommitted?: (value: SliderChangedValue<Value>, event: Event) => void,
  /** @default 0 */
  min?: number,
  /** @default 100 */
  max?: number,
  /** The values snap to multiples of `step`, counted from `min`. @default 1 */
  step?: number,
  /** The step of Page Up / Page Down and Shift + arrow keys. @default 10 */
  largeStep?: number,
  /** The minimum number of steps between the thumbs of a range. @default 0 */
  minStepsBetweenValues?: number,
  /** @default "horizontal" */
  orientation?: SliderOrientation,
  disabled?: boolean,
  /** Submitted name. A range submits one value per thumb under it. Inside a `BaseFormField`, the field's name is used. */
  name?: string,
  /** The `id` of a `<form>` to submit with, when the slider isn't inside it. */
  form?: string,
  /** How the value is formatted for `Value` and screen readers. */
  format?: Intl.NumberFormatOptions,
  /** The locale used to format the value. Defaults to the user's runtime locale. */
  locale?: Intl.LocalesArgument,
  /**
   * Where the thumbs sit at `min` and `max`: centered on the control's edge, or inside it (`edge`).
   * `edge-client-only` is `edge` without the server-rendering script.
   * @default "center"
   */
  thumbAlignment?: "center" | "edge" | "edge-client-only",
  /**
   * What thumbs of a range do when they meet while dragging: push each other, swap places, or stop.
   * @default "push"
   */
  thumbCollisionBehavior?: "push" | "swap" | "none",
  /** The slider's visible name. It labels every thumb for assistive technology. */
  label?: ReactNode,
  /** Classes for the label `<div>`. */
  labelClassName?: string,
  renderLabel?: RenderProp<"div", SliderState>,
  /** Shows the value as text next to the label. A function shows something else, e.g. `"20 to 80"`. */
  showValue?: boolean | ((formattedValues: readonly string[], values: readonly number[]) => ReactNode),
  /** Classes for the value `<output>`. */
  valueClassName?: string,
  renderValue?: RenderProp<"output", SliderState>,
  /** The track's thickness and the thumbs' size. */
  size?: SliderSize,
  /** Classes for the control `<div>`, the area that reacts to the pointer. */
  controlClassName?: string,
  renderControl?: RenderProp<"div", SliderState>,
  /** Classes for the track `<div>`. */
  trackClassName?: string,
  renderTrack?: RenderProp<"div", SliderState>,
  /** Classes for the indicator `<div>`, the filled part of the track. */
  indicatorClassName?: string,
  renderIndicator?: RenderProp<"div", SliderState>,
  /** Classes for every thumb `<div>`. */
  thumbClassName?: string,
  renderThumb?: RenderProp<"div", SliderState>,
  /** The thumbs' accessible names, built from their index. Use it when no label names the slider. */
  getAriaLabel?: (index: number) => string,
  /** Text that screen readers announce for a thumb's value. */
  getAriaValueText?: (formattedValue: string, value: number, index: number) => string,
  /**
   * Lays out the slider's parts yourself (`BaseSlider.Label`, `.Value`, `.Control`, `.Track`, `.Indicator`, `.Thumb`).
   * When given, the built-in label, value and control aren't rendered.
   */
  children?: ReactNode,
};

/**
 * An input for a number, or a range of numbers, within known bounds.
 * Renders a `<div>`: the label and the value on top, the control with its track and thumbs below.
 */
const BaseSlider = <Value extends number | readonly number[]>({
  label,
  labelClassName,
  renderLabel,
  showValue = false,
  valueClassName,
  renderValue,
  size = "md",
  controlClassName,
  renderControl,
  trackClassName,
  renderTrack,
  indicatorClassName,
  renderIndicator,
  thumbClassName,
  renderThumb,
  getAriaLabel,
  getAriaValueText,
  onValueChange,
  onValueCommitted,
  className,
  children,
  ...otherProps
}: BaseSliderProps<Value>) => {
  const initialValue: unknown = otherProps.value ?? otherProps.defaultValue;
  const thumbCount = Array.isArray(initialValue) ? initialValue.length : 1;
  return (
    <Slider.Root<Value>
      {...otherProps}
      onValueChange={onValueChange && ((value, details) => onValueChange(value, details.event))}
      onValueCommitted={onValueCommitted && ((value, details) => onValueCommitted(value, details.event))}
      className={cn(
        "flex",
        "flex-wrap",
        "items-center",
        "gap-x-2",
        "gap-y-1",
        "data-[orientation=vertical]:flex-col",
        "data-[orientation=vertical]:flex-nowrap",
        className,
      )}
    >
      {children ?? (
        <>
          {typeof label !== "undefined" && (
            <BaseSliderLabel render={renderLabel} className={cn("data-[orientation=horizontal]:grow", labelClassName)}>
              {label}
            </BaseSliderLabel>
          )}
          {showValue !== false && (
            <BaseSliderValue
              render={renderValue}
              className={cn("data-[orientation=horizontal]:ms-auto", "tabular-nums", valueClassName)}
            >
              {typeof showValue === "function" ? showValue : undefined}
            </BaseSliderValue>
          )}
          <BaseSliderControl render={renderControl} className={controlClassName}>
            <BaseSliderTrack size={size} render={renderTrack} className={trackClassName}>
              <BaseSliderIndicator render={renderIndicator} className={indicatorClassName} />
              {Array.from({ length: thumbCount }, (_, index) => (
                <BaseSliderThumb
                  key={index}
                  index={index}
                  size={size}
                  render={renderThumb}
                  className={thumbClassName}
                  getAriaLabel={getAriaLabel}
                  getAriaValueText={getAriaValueText}
                />
              ))}
            </BaseSliderTrack>
          </BaseSliderControl>
        </>
      )}
    </Slider.Root>
  );
};

export default Object.assign(BaseSlider, {
  Label: BaseSliderLabel,
  Value: BaseSliderValue,
  Control: BaseSliderControl,
  Track: BaseSliderTrack,
  Indicator: BaseSliderIndicator,
  Thumb: BaseSliderThumb,
});
