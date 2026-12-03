# `BaseAvatar`

Import from `@omer-x/tailwind-ui-kit/display`. See the [README](../../README.md) for setup, theming and the other components.

A Base UI [`Avatar`](https://base-ui.com/react/components/avatar): a profile picture with a fallback (initials or an icon) shown while it is missing, loading or broken.

```tsx
import { BaseAvatar } from "@omer-x/tailwind-ui-kit/display";

<BaseAvatar.Root size="sm" className="bg-neutral-200 font-medium">
  <BaseAvatar.Image src={user.photoUrl} alt={user.name} />
  <BaseAvatar.Fallback>{initials}</BaseAvatar.Fallback>
</BaseAvatar.Root>
```

The parts are reached with dot notation (`BaseAvatar.Image`), which works in server components too. Function props (render functions, handlers such as `onValueChange`) can only be passed from a client component, e.g. your app's themed wrapper.

| Part | Renders | Description |
|------|---------|-------------|
| `BaseAvatar.Root` | `<span>` | A round, centered, `overflow-hidden` box of the given size. Make it square with `className="rounded-md"` |
| `BaseAvatar.Image` | `<img>` | The picture, covering the box (`size-full object-cover`). Rendered only once it has loaded |
| `BaseAvatar.Fallback` | `<span>` | Fills the box and centers its content. Rendered until the image has loaded |

Every part takes `className` and `render`.

`BaseAvatar.Root` props:

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `size` | `"lg" \| "md" \| "sm" \| "xs"` | `"md"` | `size-12 text-lg` / `size-10 text-base` / `size-8 text-sm` / `size-6 text-xs` |
| `render` | `RenderProp<"span", AvatarState>` | | The state is `{ imageLoadingStatus }`: `"idle"`, `"loading"`, `"loaded"` or `"error"` |

`BaseAvatar.Image` props:

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `onLoadingStatusChange` | `(status) => void` | | Called when the image starts loading, loads or fails |
| `keepMounted` | `boolean` | `false` | Keeps the `<img>` in the DOM and loads it in place instead of preloading it. Use it for `loading="lazy"` or an optimized image component (`render={<NextImage … />}`). Hide it until it loads with `data-loading:invisible data-error:hidden` |
| `render` | `RenderProp<"img", AvatarImageState>` | | The avatar's state plus `transitionStatus` |

`BaseAvatar.Fallback` props:

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `delay` | `number` | `0` | Milliseconds to wait before showing, so a fast image doesn't flash it |
| `render` | `RenderProp<"span", AvatarState>` | | |

Data attributes: the image has `data-starting-style` / `data-ending-style` while it appears and disappears, so it can fade in (`transition-opacity data-starting-style:opacity-0`). With `keepMounted`, it has `data-loading` while loading and `data-error` when it failed.
