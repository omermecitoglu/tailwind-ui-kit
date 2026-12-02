# `createTooltipHandle`

Import from `@omer-x/tailwind-ui-kit/overlay`. See the [README](../../README.md) for setup, theming and the other components.

Opens one tooltip from triggers anywhere on the page, or from code. Each trigger can pass a `payload`, which the tooltip's function children receive:

```tsx
import { BaseTooltip, createTooltipHandle } from "@omer-x/tailwind-ui-kit/overlay";

const shortcutTooltip = createTooltipHandle<{ id: string, keys: string }>();

// triggers anywhere on the page
<BaseTooltip.Trigger id={`shortcut-${s.id}`} handle={shortcutTooltip} payload={s} render={<Button />}>{s.label}</BaseTooltip.Trigger>

// one tooltip on the page
<BaseTooltip.Root handle={shortcutTooltip}>
  {({ payload }) => payload && (
    <BaseTooltip.Popup>{payload.keys}</BaseTooltip.Popup>
  )}
</BaseTooltip.Root>

// from code
shortcutTooltip.open("shortcut-copy");
```

A `TooltipHandle<Payload>` has `open(triggerId)`, `close()` and `isOpen`. Like `MenuHandle`, it has no `openWithPayload`: a tooltip is placed against its trigger, so `open` needs the `id` of a trigger with the same handle.

- Calls are **ignored while the tooltip isn't mounted**. Keep the `BaseTooltip` with the handle rendered.
- Call them **from event handlers or effects, never during render**.
