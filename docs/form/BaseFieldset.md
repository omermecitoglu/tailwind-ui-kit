# `BaseFieldset`

Import from `@omer-x/tailwind-ui-kit/form`. See the [README](../../README.md) for setup, theming and the other components.

A Base UI [`Fieldset`](https://base-ui.com/react/components/fieldset): a native `<fieldset>` that groups related controls under a stylable legend. The legend is linked to the fieldset (`aria-labelledby`), so screen readers announce it as the group's name.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `legend` | `ReactNode` | | The caption, rendered before the children. Without it, no legend is rendered |
| `legendClassName` | `string` | | Classes for the legend `<div>` (default `font-semibold`) |
| `renderLegend` | `RenderProp<"div", FieldsetState>` | | Render another element for the legend (e.g. a heading) |
| `disabled` | `boolean` | | Disables every control inside, `BaseFormField`s included |
| `className` | `string` | | Classes for the `<fieldset>` (default `flex min-w-0 flex-col gap-3`) |
| `render` | `RenderProp<"fieldset", FieldsetState>` | | Render another element for the fieldset |
| …rest | | | `<fieldset>` props |

Render functions get `FieldsetState`: `{ disabled }`. The fieldset and the legend set `data-disabled` when disabled.

```tsx
<BaseFieldset legend="Billing address" className="rounded border p-4" legendClassName="border-b pb-2">
  <BaseFormField name="street" label="Street" schema={Schema.shape.street} />
  <BaseFormField name="city" label="City" schema={Schema.shape.city} />
</BaseFieldset>
```
