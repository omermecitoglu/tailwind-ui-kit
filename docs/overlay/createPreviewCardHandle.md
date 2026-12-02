# `createPreviewCardHandle`

Import from `@omer-x/tailwind-ui-kit/overlay`. See the [README](../../README.md) for setup, theming and the other components.

Opens one preview card from links anywhere on the page, or from code. Each trigger can pass a `payload`, which the preview card's function children receive:

```tsx
import { BasePreviewCard, createPreviewCardHandle } from "@omer-x/tailwind-ui-kit/overlay";

const articlePreview = createPreviewCardHandle<{ id: string, title: string, summary: string }>();

// triggers anywhere on the page
<BasePreviewCard.Trigger id={`article-${a.id}`} handle={articlePreview} payload={a} render={<Link href={`/wiki/${a.id}`} />}>{a.title}</BasePreviewCard.Trigger>

// one preview card on the page
<BasePreviewCard.Root handle={articlePreview}>
  {({ payload }) => payload && (
    <BasePreviewCard.Popup>
      <BasePreviewCard.Viewport>{payload.summary}</BasePreviewCard.Viewport>
    </BasePreviewCard.Popup>
  )}
</BasePreviewCard.Root>

// from code
articlePreview.open("article-kerning");
```

A `PreviewCardHandle<Payload>` has `open(triggerId)`, `close()` and `isOpen`. Like `PopoverHandle` and `TooltipHandle`, it has no `openWithPayload`: a preview card is placed against its trigger, so `open` needs the `id` of a trigger with the same handle.

- Calls are **ignored while the preview card isn't mounted**. Keep the `BasePreviewCard` with the handle rendered.
- Call them **from event handlers or effects, never during render**.
