# `BaseMeter`

Import from `@omer-x/tailwind-ui-kit/display`. See the [README](../../README.md) for setup, theming and the other components.

A Base UI [`Meter`](https://base-ui.com/react/components/meter): a graphical display of a numeric value within a known range, like disk usage or battery level. It renders a `<div role="meter">` with the label and the value on top and the track below (`flex flex-wrap`). For a task's completion, use a progress bar instead.

```tsx
import { BaseMeter } from "@omer-x/tailwind-ui-kit/display";

<BaseMeter.Root
  value={usedGb}
  max={quotaGb}
  label="Storage used"
  showValue
  trackClassName="bg-neutral-200"
  indicatorClassName="bg-blue-600"
/>
```

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` | `number` | | The current value, clamped to `min`…`max` |
| `min` / `max` | `number` | `0` / `100` | The range |
| `format` | `Intl.NumberFormatOptions` | | How the value is formatted. Without it, it is shown as a percentage of the range |
| `locale` | `Intl.LocalesArgument` | runtime locale | The locale used to format the value |
| `getAriaValueText` | `(formattedValue, value) => string` | | What screen readers announce for the value |
| `label` | `ReactNode` | | The visible name. It labels the meter. Without it, nothing is rendered for it: use `aria-label` |
| `labelClassName` | `string` | | Classes for the label `<span>` (default `grow`) |
| `renderLabel` | `RenderProp<"span", MeterState>` | | Render another element for the label |
| `showValue` | `boolean \| (formattedValue, value) => ReactNode` | `false` | Shows the value as text next to the label. A function shows something else, e.g. `` (f) => `${f} of 5 kWh` `` |
| `valueClassName` | `string` | | Classes for the value `<span>` (default `ms-auto tabular-nums`). It is `aria-hidden`: screen readers read the meter's value |
| `renderValue` | `RenderProp<"span", MeterState>` | | Render another element for the value |
| `size` | `"lg" \| "md" \| "sm" \| "xs"` | `"md"` | The track's height: `h-3` / `h-2` / `h-1.5` / `h-1` |
| `trackClassName` | `string` | | Classes for the track `<div>` (default `relative block w-full overflow-hidden rounded-full`) |
| `renderTrack` | `RenderProp<"div", MeterState>` | | Render another element for the track |
| `indicatorClassName` | `string` | | Classes for the indicator `<div>`, the filled part. Its width is set inline and transitions (`transition-[width] duration-500`) |
| `renderIndicator` | `RenderProp<"div", MeterState>` | | Render another element for the indicator |
| `children` | `ReactNode` | | Lays out the parts yourself (see below). The built-in label, value and track aren't rendered then |
| `className` | `string` | | Classes for the root `<div>` |
| `render` | `RenderProp<"div", MeterState>` | | Render another element for the root |
| …rest | | | `<div>` props |

To place the parts yourself, e.g. the value inside the track, pass them as children. Dot notation works in server components too; function props still need a client component.

```tsx
<BaseMeter.Root value={24}>
  <BaseMeter.Label className="sr-only">Upload quota</BaseMeter.Label>
  <BaseMeter.Track className="h-5 bg-neutral-200">
    <BaseMeter.Indicator className="bg-blue-600" />
    <BaseMeter.Value className="absolute inset-0 flex items-center justify-center" />
  </BaseMeter.Track>
</BaseMeter.Root>
```

| Part | Renders | Props |
|------|---------|-------|
| `BaseMeter.Label` | `<span>` | `className`, `render` |
| `BaseMeter.Track` | `<div>` | `size`, `className`, `render` |
| `BaseMeter.Indicator` | `<div>` | `className`, `render` |
| `BaseMeter.Value` | `<span>` | `className`, `render`, `children?: (formattedValue, value) => ReactNode` |

Render functions get `MeterState`, which is empty for now. The meter sets no data attributes: style value ranges in your wrapper (e.g. pick the indicator color from `value`).
