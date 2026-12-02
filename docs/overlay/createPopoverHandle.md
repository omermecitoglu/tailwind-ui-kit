# `createPopoverHandle`

Import from `@omer-x/tailwind-ui-kit/overlay`. See the [README](../../README.md) for setup, theming and the other components.

Opens one popover from triggers anywhere on the page, or from code. Each trigger can pass a `payload`, which the popover's function children receive:

```tsx
import { BasePopover, createPopoverHandle } from "@omer-x/tailwind-ui-kit/overlay";

const contactPopover = createPopoverHandle<{ id: string, name: string, email: string }>();

// triggers anywhere on the page
<BasePopover.Trigger id={`contact-${c.id}`} handle={contactPopover} payload={c} render={<Button />}>{c.name}</BasePopover.Trigger>

// one popover on the page
<BasePopover.Root handle={contactPopover}>
  {({ payload }) => payload && (
    <BasePopover.Popup>
      <BasePopover.Title>{payload.name}</BasePopover.Title>
      <BasePopover.Description>{payload.email}</BasePopover.Description>
    </BasePopover.Popup>
  )}
</BasePopover.Root>

// from code
contactPopover.open("contact-ada");
```

A `PopoverHandle<Payload>` has `open(triggerId)`, `close()` and `isOpen`. Like `MenuHandle` and `TooltipHandle`, it has no `openWithPayload`: a popover is placed against its trigger, so `open` needs the `id` of a trigger with the same handle.

- Calls are **ignored while the popover isn't mounted**. Keep the `BasePopover` with the handle rendered.
- Call them **from event handlers or effects, never during render**.
