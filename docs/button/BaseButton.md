# `BaseButton`

Import from `@omer-x/tailwind-ui-kit/button`. See the [README](../../README.md) for setup, theming and the other components.

A Base UI [`Button`](https://base-ui.com/react/components/button) with sizes, a pending state and a ripple effect on click.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `size` | `"lg" \| "md" \| "sm" \| "xs"` | `"md"` | Height, padding, font size and gap |
| `pending` | `boolean` | `false` | Shows the spinner, blocks clicks and keeps the button focusable |
| `spinner` | `ReactNode` | | Shown while pending. Without it nothing is shown, and `data-pending` still marks the state |
| `iconOnly` | `boolean` | `false` | A square button for a single icon. Requires `aria-label`. While pending, the spinner replaces the icon |
| `render` | `RenderProp<"button", ButtonState>` | | Render another element, e.g. your app's link. The state is `{ disabled }` |
| `nativeButton` | `boolean` | `true` | Set to `false` when `render` doesn't render a `<button>` |
| `focusableWhenDisabled` | `boolean` | `false` | Keeps a disabled button in the tab order |
| …rest | `<button>` props | | `disabled`, `type`, `onClick`, … |

- **Pending** means the `pending` prop is set, **or** the button has `type="submit"` and its form is submitting (a `BaseForm` or a form with a native action). Either way the button shows `spinner`, ignores clicks, keeps keyboard focus, and sets `aria-busy="true"` and `data-pending`.
- Children are laid out with flex and a size-based gap, so icons and text line up without extra markup.
- The ripple uses `bg-current`, so it follows the button's text color. It is skipped when `onClick` calls `preventDefault()`, and hidden when the user prefers reduced motion.
- The kit bundles no icons. Pass your own `spinner` (and icons as children), usually once in your themed wrapper.

```tsx
<Button size="sm" pending={isSaving}>Save</Button>
<Button iconOnly aria-label="Delete"><TrashIcon /></Button>
```

**Links that look like buttons:** render your app's own link (so typed routes keep working) and set `nativeButton={false}`:

```tsx
<Button render={<Link href="/products/new" />} nativeButton={false}>New product</Button>
```
