# `TooltipProvider`

Import from `@omer-x/tailwind-ui-kit/providers`. See the [README](../../README.md) for setup, theming and the other components.

Shares the hover delay between the tooltips inside it: once one tooltip is shown, the next one opens instantly. Place it once around your app (or a toolbar) in a `"use client"` file. It renders no element and is also available as `BaseTooltip.Provider`.

```tsx
import { TooltipProvider } from "@omer-x/tailwind-ui-kit/providers";

<TooltipProvider delay={300}>{children}</TooltipProvider>
```

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `delay` | `number` | `600` | The wait before opening a tooltip on hover, in ms. A trigger's own `delay` wins |
| `closeDelay` | `number` | `0` | The wait before closing a tooltip, in ms. A trigger's own `closeDelay` wins |
| `timeout` | `number` | `400` | A tooltip opened within this time after another one closed opens without a delay, in ms |
