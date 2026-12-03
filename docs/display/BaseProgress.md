# `BaseProgress`

Import from `@omer-x/tailwind-ui-kit/display`. See the [README](../../README.md) for setup, theming and the other components.

A Base UI [`Progress`](https://base-ui.com/react/components/progress): a progress bar for a long-running task, like an upload. It renders a `<div role="progressbar">` with the label and the value on top and the track below (`flex flex-wrap`). It looks and sizes like [`BaseMeter`](BaseMeter.md); use a meter for a value that isn't a task's completion, like disk usage.

```tsx
import { BaseProgress } from "@omer-x/tailwind-ui-kit/display";

<BaseProgress.Root
  value={uploadedPercent}
  label="Uploading"
  showValue
  trackClassName="bg-neutral-200"
  indicatorClassName="bg-blue-600 data-complete:bg-green-600"
/>
```

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` | `number \| null` | | The current value, clamped to `min`…`max`. `null` makes the progress bar indeterminate |
| `min` / `max` | `number` | `0` / `100` | The range |
| `format` | `Intl.NumberFormatOptions` | | How the value is formatted. Without it, it is shown as a percentage of the range |
| `locale` | `Intl.LocalesArgument` | runtime locale | The locale used to format the value |
| `getAriaValueText` | `(formattedValue, value) => string` | | What screen readers announce for the value |
| `label` | `ReactNode` | | The visible name. It labels the progress bar. Without it, nothing is rendered for it: use `aria-label` |
| `labelClassName` | `string` | | Classes for the label `<span>` (default `grow`) |
| `renderLabel` | `RenderProp<"span", ProgressState>` | | Render another element for the label |
| `showValue` | `boolean \| (formattedValue, value) => ReactNode` | `false` | Shows the value as text next to the label. A function shows something else, e.g. `` (f) => `${f} of 12 files` ``. Both arguments are `null` while indeterminate |
| `valueClassName` | `string` | | Classes for the value `<span>` (default `ms-auto tabular-nums`). It is `aria-hidden`: screen readers read the progress bar's value. Empty while indeterminate |
| `renderValue` | `RenderProp<"span", ProgressState>` | | Render another element for the value |
| `size` | `"lg" \| "md" \| "sm" \| "xs"` | `"md"` | The track's height: `h-3` / `h-2` / `h-1.5` / `h-1` |
| `trackClassName` | `string` | | Classes for the track `<div>` (default `relative block w-full overflow-hidden rounded-full`) |
| `renderTrack` | `RenderProp<"div", ProgressState>` | | Render another element for the track |
| `indicatorClassName` | `string` | | Classes for the indicator `<div>`, the filled part. Its width is set inline and transitions (`transition-[width] duration-500`). While indeterminate it fills the track and pulses (`data-indeterminate:w-full data-indeterminate:animate-pulse`, off with reduced motion) |
| `renderIndicator` | `RenderProp<"div", ProgressState>` | | Render another element for the indicator |
| `children` | `ReactNode` | | Lays out the parts yourself (see below). The built-in label, value and track aren't rendered then |
| `className` | `string` | | Classes for the root `<div>` |
| `render` | `RenderProp<"div", ProgressState>` | | Render another element for the root |
| …rest | | | `<div>` props |

To place the parts yourself, e.g. the value inside the track, pass them as children. Dot notation works in server components too; function props still need a client component.

```tsx
<BaseProgress.Root value={40}>
  <BaseProgress.Label className="sr-only">Export</BaseProgress.Label>
  <BaseProgress.Track className="h-5 bg-neutral-200">
    <BaseProgress.Indicator className="bg-blue-600" />
    <BaseProgress.Value className="absolute inset-0 flex items-center justify-center" />
  </BaseProgress.Track>
</BaseProgress.Root>
```

| Part | Renders | Props |
|------|---------|-------|
| `BaseProgress.Label` | `<span>` | `className`, `render` |
| `BaseProgress.Track` | `<div>` | `size`, `className`, `render` |
| `BaseProgress.Indicator` | `<div>` | `className`, `render` |
| `BaseProgress.Value` | `<span>` | `className`, `render`, `children?: (formattedValue, value) => ReactNode` |

## State

Render functions get `ProgressState`: `{ status: ProgressStatus }`, where `ProgressStatus` is `"indeterminate" | "progressing" | "complete"`. Every part carries the matching data attribute:

| Attribute | When |
|-----------|------|
| `data-indeterminate` | `value` is `null` |
| `data-progressing` | `value` is below `max` |
| `data-complete` | `value` has reached `max` |
