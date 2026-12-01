# `createToastManager`

Import from `@omer-x/tailwind-ui-kit/feedback`. See the [README](../../README.md) for setup, theming and the other components.

Creates a toast manager (`ToastManager`, with `add`, `update`, `close` and `promise` as in `useToast`) for code outside React, such as a fetch wrapper. Give it to a provider, which shows its toasts. Calls are ignored while no provider uses it.

```ts
// src/toasts.ts
export const toastManager = createToastManager();

// anywhere
toastManager.add({ title: "Session expired", type: "error" });
```

```tsx
<ToastProvider manager={toastManager}>…</ToastProvider>
```

`useToast` inside that provider manages the same toasts.
