# `DistributiveOmit`

Import from `@omer-x/tailwind-ui-kit/utils`. See the [README](../../README.md) for setup, theming and the other components.

`DistributiveOmit<T, K>` is `Omit` for union types: it omits the keys `K` from each member of `T` separately.

Some props types are unions, e.g. `BaseButtonProps` (a text button, an icon + text button, or an icon-only button that requires `aria-label`). A plain `Omit` merges the members first, so the link between them is lost: an icon-only button no longer requires `aria-label`, and spreading the props back fails to type-check:

```tsx
type Props = Omit<ComponentProps<typeof Button>, "variant">;
const DangerButton = (props: Props) => <Button {...props} variant="danger" />;
// TS: Type 'boolean | undefined' is not assignable to type 'true'
```

Use `DistributiveOmit` in every wrapper, including wrappers of your own wrappers:

```tsx
"use client";
import { type DistributiveOmit } from "@omer-x/tailwind-ui-kit/utils";

type Props = DistributiveOmit<ComponentProps<typeof Button>, "variant">;
const DangerButton = (props: Props) => <Button {...props} variant="danger" />;
```

Like `Omit`, it doesn't check that the keys exist.
