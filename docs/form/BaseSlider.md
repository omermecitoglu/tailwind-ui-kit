# `BaseSlider`

Import from `@omer-x/tailwind-ui-kit/form`. See the [README](../../README.md) for setup, theming and the other components.

A Base UI [`Slider`](https://base-ui.com/react/components/slider): pick a number, or a range of numbers, within known bounds by dragging a thumb, pressing the track or using the keyboard (arrows by `step`, Page Up / Page Down by `largeStep`, Home / End to the bounds). It renders a `<div>` with the label and the value on top and the control below (`flex flex-wrap`). An array value makes a range slider with one thumb per value.

```tsx
import { BaseSlider } from "@omer-x/tailwind-ui-kit/form";

<BaseSlider.Root
  label="Volume"
  defaultValue={40}
  showValue
  trackClassName="bg-neutral-200"
  indicatorClassName="bg-blue-600"
  thumbClassName="border-2 border-blue-600 bg-white outline-blue-500"
/>
```

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` / `defaultValue` | `number \| number[]` | | The value, controlled / uncontrolled. An array makes a range |
| `onValueChange` | `(value, event) => void` | | Called on every move with the new value and the DOM event |
| `onValueCommitted` | `(value, event) => void` | | Called with the final value when a drag ends or a key press is done |
| `min` / `max` | `number` | `0` / `100` | The bounds |
| `step` | `number` | `1` | Values snap to multiples of it, counted from `min` |
| `largeStep` | `number` | `10` | The step of Page Up / Page Down and Shift + arrows |
| `minStepsBetweenValues` | `number` | `0` | The minimum gap between the thumbs of a range, in steps |
| `thumbCollisionBehavior` | `"push" \| "swap" \| "none"` | `"push"` | What thumbs of a range do when they meet while dragging |
| `thumbAlignment` | `"center" \| "edge" \| "edge-client-only"` | `"center"` | Where the thumbs sit at the bounds: centered on the control's edge, or inside it |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | A vertical slider stacks the parts in a column. Give it a height |
| `disabled` | `boolean` | | |
| `name`, `form` | `string` | | Form props. Each thumb submits its value under `name`, so a range sends one value per thumb. Inside `BaseFormField`, the field's `name` is used |
| `format` | `Intl.NumberFormatOptions` | | How values are formatted for the value text and screen readers |
| `locale` | `Intl.LocalesArgument` | runtime locale | The locale used to format values |
| `label` | `ReactNode` | | The visible name. It labels every thumb. Not needed inside `BaseFormField`, whose `label` names it |
| `labelClassName` | `string` | | Classes for the label `<div>` (default `grow` while horizontal) |
| `renderLabel` | `RenderProp<"div", SliderState>` | | Render another element for the label |
| `showValue` | `boolean \| (formattedValues, values) => ReactNode` | `false` | Shows the value as text next to the label (a range shows `20 – 80`). A function shows something else, e.g. `` (f) => f.join(" to ") `` |
| `valueClassName` | `string` | | Classes for the value `<output>` (default `ms-auto tabular-nums` while horizontal) |
| `renderValue` | `RenderProp<"output", SliderState>` | | Render another element for the value |
| `size` | `"lg" \| "md" \| "sm" \| "xs"` | `"md"` | The track's thickness (`2` / `1.5` / `1` / `0.5`) and the thumbs' size (`size-5` / `4` / `3.5` / `3`) |
| `controlClassName` | `string` | | Classes for the control `<div>`, the area that reacts to the pointer (default `flex touch-none items-center select-none`, full width with `py-2` while horizontal) |
| `renderControl` | `RenderProp<"div", SliderState>` | | Render another element for the control |
| `trackClassName` | `string` | | Classes for the track `<div>` (default `rounded-full`, full length) |
| `renderTrack` | `RenderProp<"div", SliderState>` | | Render another element for the track |
| `indicatorClassName` | `string` | | Classes for the indicator `<div>`, the filled part (default `rounded-full`). Its position and length are set inline |
| `renderIndicator` | `RenderProp<"div", SliderState>` | | Render another element for the indicator |
| `thumbClassName` | `string` | | Classes for every thumb `<div>` (default `rounded-full`, a focus outline through `has-focus-visible:outline-2 outline-offset-2`: set its color) |
| `renderThumb` | `RenderProp<"div", SliderState>` | | Render another element for the thumbs. Keep `props.children`: it holds the thumb's `<input type="range">` |
| `getAriaLabel` | `(index) => string` | | The thumbs' accessible names. Use it without a `label`, or to name the thumbs of a range |
| `getAriaValueText` | `(formattedValue, value, index) => string` | | What screen readers announce for a thumb's value |
| `children` | `ReactNode` | | Lays out the parts yourself (see below). The built-in label, value and control aren't rendered then |
| `className` | `string` | | Classes for the root `<div>` |
| `render` | `RenderProp<"div", SliderState>` | | Render another element for the root |
| …rest | | | `<div>` props |

To place the parts yourself, pass them as children. Dot notation works in server components too; function props still need a client component.

```tsx
<BaseSlider.Root defaultValue={[20, 80]} className="flex-col items-stretch">
  <BaseSlider.Label>Price</BaseSlider.Label>
  <BaseSlider.Control>
    <BaseSlider.Track className="bg-neutral-200">
      <BaseSlider.Indicator className="bg-blue-600" />
      <BaseSlider.Thumb index={0} className="bg-blue-600" getAriaLabel={() => "Minimum price"} />
      <BaseSlider.Thumb index={1} className="bg-blue-600" getAriaLabel={() => "Maximum price"} />
    </BaseSlider.Track>
  </BaseSlider.Control>
  <BaseSlider.Value>{formatted => formatted.join(" to ")}</BaseSlider.Value>
</BaseSlider.Root>
```

| Part | Renders | Props |
|------|---------|-------|
| `BaseSlider.Label` | `<div>` | `className`, `render` |
| `BaseSlider.Value` | `<output>` | `className`, `render`, `children?: (formattedValues, values) => ReactNode` |
| `BaseSlider.Control` | `<div>` | `className`, `render` |
| `BaseSlider.Track` | `<div>` | `size`, `className`, `render` |
| `BaseSlider.Indicator` | `<div>` | `className`, `render` |
| `BaseSlider.Thumb` | `<div>` with a hidden `<input type="range">` | `index` (needed to server-render a range), `size`, `disabled`, `getAriaLabel`, `getAriaValueText`, `inputRef`, `onFocus` / `onBlur` / `onKeyDown` (on the input), `className`, `render` |

Render functions get `SliderState`: `{ values, min, max, step, orientation, disabled, dragging, activeThumbIndex, touched, dirty, valid, focused }`. Every part sets `data-orientation`, `data-disabled` and `data-dragging`; inside `BaseFormField` also `data-valid` / `data-invalid`, `data-touched`, `data-dirty` and `data-focused`. Thumbs set `data-index`.

**In a form.** Put it in `BaseFormField`'s `children`. The field gives it its `name`, label, server errors and `data-invalid`, and `onlyDirty` sees its value (`defaultValues` holds a number, or an array for a range). Read the bounds from the schema:

```tsx
<BaseFormField name="rating" label="Rating" schema={z.coerce.number().int().min(0).max(10)}>
  {constraints => (
    <BaseSlider.Root defaultValue={5} min={Number(constraints.min)} max={Number(constraints.max)} showValue />
  )}
</BaseFormField>
```
