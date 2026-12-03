# `BaseCollapsible`

Import from `@omer-x/tailwind-ui-kit/disclosure`. See the [README](../../README.md) for setup, theming and the other components.

A Base UI [`Collapsible`](https://base-ui.com/react/components/collapsible): a panel shown or hidden by a button.

```tsx
import { BaseCollapsible } from "@omer-x/tailwind-ui-kit/disclosure";

<BaseCollapsible.Root>
  <BaseCollapsible.Trigger className="rounded-md px-3 py-1.5" icon={<ChevronDown />} iconClassName="in-data-panel-open:rotate-180">
    Recovery keys
  </BaseCollapsible.Trigger>
  <BaseCollapsible.Panel>
    <div className="p-4">alien-bean-pasta</div>
  </BaseCollapsible.Panel>
</BaseCollapsible.Root>
```

Like `BaseAccordion`, the parts use dot notation, which works in server components too. Function props still need a client component.

| Part | Renders | Description |
|------|---------|-------------|
| `BaseCollapsible.Root` | `<div>` | Groups the trigger with the panel and holds whether it is open |
| `BaseCollapsible.Trigger` | `<button>` | Opens and closes the panel. An inline flex row with a focus outline |
| `BaseCollapsible.Panel` | `<div>` | The content, with a height transition (shared with Accordion). **Put padding on an element inside it**, so it can shrink to zero |

Every part takes `className` and `render`.

`BaseCollapsible.Root` props:

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `open` / `defaultOpen` | `boolean` | `false` | Controlled / initial state of the panel |
| `onOpenChange` | `(open, event) => void` | | Called with the new state and the DOM event that changed it (`undefined` when changed from code) |
| `disabled` | `boolean` | `false` | Ignores user interaction |
| `render` | `RenderProp<"div", CollapsibleState>` | | The state is `{ open, disabled }` |

`BaseCollapsible.Trigger` props:

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `icon` | `ReactNode` | | Shown after the text, in a `<span>` with a transform transition. Nothing is rendered without it |
| `iconClassName` | `string` | | Classes for the icon's `<span>`, e.g. `in-data-panel-open:rotate-180` |
| `render` | `RenderProp<"button", CollapsibleState>` | | Replaces the button |
| `nativeButton` | `boolean` | `true` | Set to `false` when `render` doesn't render a `<button>` |

`BaseCollapsible.Panel` props:

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `keepMounted` | `boolean` | `false` | Keeps the closed panel in the DOM |
| `hiddenUntilFound` | `boolean` | `false` | Keeps the closed panel hidden with `hidden="until-found"`, so the browser's page search finds and opens it. Overrides `keepMounted` |
| `render` | `RenderProp<"div", CollapsiblePanelState>` | | The state is `{ open, disabled, transitionStatus }` |

Data attributes: the root and panel have `data-open` / `data-closed`. The trigger has `data-panel-open`. Disabled parts have `data-disabled`. The panel has `data-starting-style` / `data-ending-style` during its transition.
