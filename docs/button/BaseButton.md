# `BaseButton`

Import from `@omer-x/tailwind-ui-kit/button`. See the [README](../../README.md) for setup, theming and the other components.

A Base UI [`Button`](https://base-ui.com/react/components/button) with sizes, a pending state and a ripple effect on click.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `size` | `"lg" \| "md" \| "sm" \| "xs"` | `"md"` | Height, padding, font size and gap |
| `pending` | `boolean` | `false` | Shows the spinner, blocks clicks and keeps the button focusable |
| `spinner` | `ReactNode` | | Shown while pending. Replaces `icon` (or appears before `children` when there is no `icon`). Without it nothing is shown, and `data-pending` still marks the state |
| `icon` | `ReactNode` | | Leading icon, replaced by `spinner` while pending. Without `children`, the button is square (`data-icon-only`) and requires `aria-label` |
| `render` | `RenderProp<"button", ButtonState>` | | Render another element, e.g. your app's link. The state is `{ disabled }` |
| `nativeButton` | `boolean` | `true` | Set to `false` when `render` doesn't render a `<button>` |
| `focusableWhenDisabled` | `boolean` | `false` | Keeps a disabled button in the tab order |
| …rest | `<button>` props | | `disabled`, `type`, `onClick`, … |

- **Pending** means the `pending` prop is set, **or** the button has `type="submit"` and its form is submitting (a `BaseForm` or a form with a native action). Either way the button shows `spinner`, ignores clicks, keeps keyboard focus, and sets `aria-busy="true"` and `data-pending`.
- Children are laid out with flex and a size-based gap, so `icon` and text line up without extra markup.
- **The spinner** replaces `icon` while pending. When there is no `icon`, it is placed before the children in the same flex row (a pending "Save" button shows the spinner and "Save" side by side). To hide the label while pending, style it with the `data-pending` attribute (e.g. a `group` on the button and `group-data-pending:hidden` on the label).
- The ripple uses `bg-current`, so it follows the button's text color. It is skipped when `onClick` calls `preventDefault()`, and hidden when the user prefers reduced motion.
- The kit bundles no icons. Pass your own `spinner` (usually once in your themed wrapper) and pass button icons through the `icon` prop so they are swapped out while pending.

```tsx
<Button size="sm" pending={isSaving}>Save</Button>
<Button type="submit" icon={<RefreshIcon />}>Refresh</Button>
<Button icon={<TrashIcon />} aria-label="Delete" />
```

**Typing a wrapper.** The props type is exported as `BaseButtonProps`. It is a union (text button / icon + text button / icon-only button), and a plain `Omit` merges its members, so an icon-only button would no longer require `aria-label` and `<BaseButton {...props} />` fails to type-check. Use the kit's [`DistributiveOmit`](../utils/DistributiveOmit.md), which omits from each member. The same goes for wrappers of your own wrapper (`DistributiveOmit<ComponentProps<typeof Button>, "variant">`):

```tsx
"use client";
import { BaseButton, type BaseButtonProps } from "@omer-x/tailwind-ui-kit/button";
import { type DistributiveOmit } from "@omer-x/tailwind-ui-kit/utils";

const Button = (props: DistributiveOmit<BaseButtonProps, "spinner">) => <BaseButton {...props} spinner={<Spinner />} />;
```

**Default classes.** A `className` replaces the kit's conflicting classes (`cn` merges them), and keeps the rest:

- **Size:** `h-*`, `text-*`, `leading-*`, `gap-*` and `px-*` from `size` (`md`: `h-9 text-sm leading-6 gap-3 px-4`). The heights are the same as `BaseInput`'s, so both line up in a row. Icon-only buttons (`icon` without `children`) set `aspect-square px-0` instead of `px-*`.
- **Layout:** `relative flex items-center justify-center rounded-md font-medium select-none`. Keep `relative`: the ripple is placed against it.
- **States:** `outline-0`, a transition of every color but the outline's, `focus-visible:outline-2 focus-visible:outline-offset-2`, `cursor-pointer` and `data-disabled:cursor-default`.
- **No colors:** background, text, hover and focus outline colors are all yours (see the README's theming example).

**Links that look like buttons:** render your app's own link (so typed routes keep working) and set `nativeButton={false}`:

```tsx
<Button render={<Link href="/products/new" />} nativeButton={false}>New product</Button>
```
