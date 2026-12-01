# `ToastProvider`

Import from `@omer-x/tailwind-ui-kit/providers`. See the [README](../../README.md) for setup, theming and the other components.

Holds the toasts of the app (or a part of it). [`useToast`](../feedback/useToast.md) and [`BaseToast.Viewport`](../feedback/BaseToast.md) work inside it. Renders no element and is also available as `BaseToast.Provider`.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `timeout` | `number` | `5000` | Milliseconds before a toast closes by itself. `0` keeps toasts open until they are closed |
| `limit` | `number` | `3` | The most toasts shown at once. Older ones get `data-limited`, and the kit hides them |
| `manager` | `ToastManager` | | Shows the toasts of a [`createToastManager`](../feedback/createToastManager.md) manager |
