# `DrawerProvider`

Import from `@omer-x/tailwind-ui-kit/providers`. See the [README](../../README.md) for setup, theming and the other components.

Tells [`BaseDrawer.Indent` and `BaseDrawer.IndentBackground`](../dialog/BaseDrawer.md) whether any drawer inside it is open. Place it once around your app in a `"use client"` file. It renders no element, takes only `children`, and is also available as `BaseDrawer.Provider`.

```tsx
import { DrawerProvider } from "@omer-x/tailwind-ui-kit/providers";

<DrawerProvider>{children}</DrawerProvider>
```
