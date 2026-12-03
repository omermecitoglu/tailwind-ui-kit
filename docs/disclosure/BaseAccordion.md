# `BaseAccordion`

Import from `@omer-x/tailwind-ui-kit/disclosure`. See the [README](../../README.md) for setup, theming and the other components.

A Base UI [`Accordion`](https://base-ui.com/react/components/accordion): collapsible panels with headings. `Trigger` brings the heading around it, so each item needs three parts:

```tsx
import { BaseAccordion } from "@omer-x/tailwind-ui-kit/disclosure";

<BaseAccordion.Root className="rounded-md border">
  <BaseAccordion.Item value="shipping" className="border-b last:border-b-0">
    <BaseAccordion.Trigger className="px-5 py-4 data-panel-open:bg-blue-50" icon={<ChevronDown />} iconClassName="in-data-panel-open:rotate-180">
      Shipping
    </BaseAccordion.Trigger>
    <BaseAccordion.Panel>
      <div className="px-5 py-4">Orders ship within two days.</div>
    </BaseAccordion.Panel>
  </BaseAccordion.Item>
</BaseAccordion.Root>
```

The parts are reached with dot notation (`BaseAccordion.Item`), which works in server components too. Function props (render functions, handlers such as `onValueChange`) can only be passed from a client component, e.g. your app's themed wrapper.

| Part | Renders | Description |
|------|---------|-------------|
| `BaseAccordion.Root` | `<div>` | Groups the items and holds which ones are open |
| `BaseAccordion.Item` | `<div>` | Groups a trigger with its panel |
| `BaseAccordion.Trigger` | `<h3>` around a `<button>` | The heading that labels the panel, and the button that opens and closes it. A full-width flex row (`justify-between`) with a focus outline |
| `BaseAccordion.Panel` | `<div>` | The item's content, with a height transition (shared with Collapsible). **Put padding on an element inside it**, so it can shrink to zero |

Every part takes `className` and `render`.

`BaseAccordion.Root` props:

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` / `defaultValue` | `Value[]` | `[]` | Controlled / initial values of the open items |
| `onValueChange` | `(value, event) => void` | | Called with the open items' values and the DOM event that changed them (`undefined` when changed from code) |
| `multiple` | `boolean` | `false` | Lets several items be open at once |
| `disabled` | `boolean` | `false` | Ignores user interaction on every item |
| `keepMounted` | `boolean` | `false` | Keeps closed panels in the DOM |
| `hiddenUntilFound` | `boolean` | `false` | Keeps closed panels hidden with `hidden="until-found"`, so the browser's page search finds and opens them. Overrides `keepMounted` |
| `render` | `RenderProp<"div", AccordionState>` | | The state is `{ value, disabled }` |

`BaseAccordion.Item` props:

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` | `unknown` | generated | Identifies the item in the accordion's `value` |
| `disabled` | `boolean` | `false` | Ignores user interaction on this item |
| `onOpenChange` | `(open, event) => void` | | Called with the item's new state and the DOM event |
| `render` | `RenderProp<"div", AccordionItemState>` | | The state is `{ open, disabled, index }` |

`BaseAccordion.Trigger` props:

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `icon` | `ReactNode` | | Shown after the text, in a `<span>` with a transform transition. Nothing is rendered without it |
| `iconClassName` | `string` | | Classes for the icon's `<span>`, e.g. `in-data-panel-open:rotate-180` |
| `headerClassName` | `string` | | Classes for the heading |
| `renderHeader` | `RenderProp<"h3", AccordionItemState>` | | Replaces the heading, e.g. `<h2 />` for another level |
| `render` | `RenderProp<"button", AccordionItemState>` | | Replaces the button |
| `nativeButton` | `boolean` | `true` | Set to `false` when `render` doesn't render a `<button>` |

`BaseAccordion.Panel` takes `keepMounted` and `hiddenUntilFound` (overriding the accordion's) and `render` (`RenderProp<"div", AccordionPanelState>`, the item's state plus `transitionStatus`).

Data attributes: the item, heading and panel have `data-open` and `data-index`. The trigger has `data-panel-open`. Disabled parts have `data-disabled`. The panel has `data-starting-style` / `data-ending-style` during its transition.
