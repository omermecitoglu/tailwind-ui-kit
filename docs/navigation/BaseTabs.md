# `BaseTabs`

Import from `@omer-x/tailwind-ui-kit/navigation`. See the [README](../../README.md) for setup, theming and the other components.

A Base UI [`Tabs`](https://base-ui.com/react/components/tabs): switch between related panels on one page. A tab and its panel share a `value`:

```tsx
import { BaseTabs } from "@omer-x/tailwind-ui-kit/navigation";

<BaseTabs.Root defaultValue="overview">
  <BaseTabs.List className="gap-1">
    <BaseTabs.Tab value="overview" className="rounded-md px-4 py-2 data-active:text-white">Overview</BaseTabs.Tab>
    <BaseTabs.Tab value="details" className="rounded-md px-4 py-2 data-active:text-white">Details</BaseTabs.Tab>
    <BaseTabs.Indicator className="rounded-md bg-blue-600" />
  </BaseTabs.List>
  <BaseTabs.Panel value="overview" className="p-4">The overview.</BaseTabs.Panel>
  <BaseTabs.Panel value="details" className="p-4">The details.</BaseTabs.Panel>
</BaseTabs.Root>
```

The parts are reached with dot notation (`BaseTabs.Tab`), which works in server components too. Function props (render functions, handlers such as `onValueChange`) can only be passed from a client component, e.g. your app's themed wrapper.

| Part | Renders | Description |
|------|---------|-------------|
| `BaseTabs.Root` | `<div>` | Groups the list and the panels and holds the active tab. A flex row while vertical |
| `BaseTabs.List` | `<div role="tablist">` | Groups the tabs. A `relative`, `isolate` flex row (a column while vertical), so the indicator is placed inside it |
| `BaseTabs.Tab` | `<button role="tab">` | Activates its panel. An `inline-flex` row with a focus outline |
| `BaseTabs.Indicator` | `<span>` | Optional. Put it inside the list: it covers the active tab, behind the tabs (`-z-10`), and moves with a transition. Make it an underline with `top-auto bottom-0 h-0.5`. Hidden until the active tab is measured |
| `BaseTabs.Panel` | `<div role="tabpanel">` | The content shown while the tab with the same `value` is active. Focusable, with a focus outline |

Every part takes `className` and `render`.

`BaseTabs.Root` props:

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` / `defaultValue` | `Value \| null` | the first enabled tab | Controlled / initial value of the active tab. `null` activates none |
| `onValueChange` | `(value, event) => void` | | Called with the active tab's value and the DOM event that activated it. Uncontrolled tabs also call it with no event when they pick a tab themselves: at first without `defaultValue`, or when the active tab is disabled or removed (`null` when no enabled tab is left) |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | The direction of the list and of the arrow keys |
| `render` | `RenderProp<"div", TabsState>` | | The state is `{ orientation, tabActivationDirection }` |

`BaseTabs.List` props:

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `activateOnFocus` | `boolean` | `false` | Activates a tab as soon as the arrow keys focus it. Otherwise <kbd>Enter</kbd> or <kbd>Space</kbd> activates it |
| `loopFocus` | `boolean` | `true` | Moves focus from the last tab back to the first with the arrow keys (and the other way) |
| `render` | `RenderProp<"div", TabsState>` | | |

`BaseTabs.Tab` props:

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` | `unknown` | required | Identifies the tab and links it to its panel |
| `disabled` | `boolean` | `false` | Ignores user interaction. Without `defaultValue`, a disabled first tab isn't picked (set `defaultValue` when you render on the server) |
| `render` | `RenderProp<"button", TabsTabState>` | | The state adds `active` and `disabled` |
| `nativeButton` | `boolean` | `true` | Set to `false` when `render` doesn't render a `<button>` |

`BaseTabs.Indicator` takes `renderBeforeHydration` (shows it before React hydrates, after server rendering) and `render` (`RenderProp<"span", TabsIndicatorState>`, adding `activeTabPosition` and `activeTabSize`). The active tab's box is in the CSS variables `--active-tab-left`, `--active-tab-right`, `--active-tab-top`, `--active-tab-bottom`, `--active-tab-width` and `--active-tab-height`.

`BaseTabs.Panel` props:

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` | `unknown` | required | Shows the panel while the tab with the same `value` is active |
| `keepMounted` | `boolean` | `false` | Keeps the panel in the DOM, hidden, while its tab is inactive |
| `render` | `RenderProp<"div", TabsPanelState>` | | The state adds `hidden` and `transitionStatus` |

Data attributes: every part has `data-orientation` and `data-activation-direction` (`left`, `right`, `up`, `down` or `none`: where the active tab moved). The active tab has `data-active`, a disabled one `data-disabled`. Panels have `data-index`, `data-hidden` while inactive (with `keepMounted`), and `data-starting-style` / `data-ending-style` during their transition.
