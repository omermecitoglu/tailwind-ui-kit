# `useToast`

Import from `@omer-x/tailwind-ui-kit/feedback`. See the [README](../../README.md) for setup, theming and the other components.

Shows, updates and closes the toasts of the surrounding `ToastProvider`. Pass a type for your toasts' custom `data`: `useToast<{ icon: string }>()`.

```ts
const { toasts, add, update, close, promise } = useToast();

const id = add({ title: "Uploading…", timeout: 0 });
update(id, { title: "Uploaded", type: "success", timeout: 5000 });
close(id); // or close() for every toast

await promise(upload(file), {
  loading: "Uploading…", // a string is a shortcut for { description }
  success: result => ({ title: "Uploaded", description: result.name, type: "success" }),
  error: error => ({ title: "Upload failed", type: "error" }),
});
```

`add` options (`ToastOptions`):

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `title` | `ReactNode` | | |
| `description` | `ReactNode` | | |
| `type` | `string` | | Set as `data-type` |
| `timeout` | `number` | the provider's | Milliseconds before it closes by itself. `0` keeps it open. Timers pause while the viewport is hovered or focused, or the window loses focus |
| `priority` | `"low" \| "high"` | `"low"` | Announced politely, or urgently (`role="alertdialog"`) |
| `id` | `string` | generated | Adding a toast with an existing `id` updates it in place and restarts its timer |
| `actionProps` | `ComponentProps<"button">` | | Props of `BaseToast.Action` |
| `data` | `Data` | | Your own data, e.g. to pick an icon in the viewport |
| `onClose` | `() => void` | | Called when it starts closing |
| `onRemove` | `() => void` | | Called when it is removed, after its exit transition |
| `positionerProps` | `ToastPositionerOptions` | | Anchors the toast to an element |

`toasts` (`ToastObject[]`, newest first) are the shown toasts, with their `id`. `BaseToast.Viewport` already renders them; use it to show a count, for example.
