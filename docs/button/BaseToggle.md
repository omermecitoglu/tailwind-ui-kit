# `BaseToggle`

Import from `@omer-x/tailwind-ui-kit/button`. See the [README](../../README.md) for setup, theming and the other components.

A Base UI [`Toggle`](https://base-ui.com/react/components/toggle): a two-state button that is pressed or not. It shares `BaseButton`'s sizes and ripple effect.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `pressed` | `boolean` | | Whether it's pressed, when controlled |
| `defaultPressed` | `boolean` | `false` | Whether it's pressed at first |
| `onPressedChange` | `(pressed: boolean, event: Event) => void` | | Called with the new state and the DOM event that changed it |
| `value` | `string` | | Identifies the toggle inside a `BaseToggleGroup` |
| `size` | `"lg" \| "md" \| "sm" \| "xs"` | `"md"` | Same heights, padding, font sizes and gaps as `BaseButton` |
| `iconOnly` | `boolean` | `false` | A square toggle for a single icon. Requires `aria-label` |
| `render` | `RenderProp<"button", ToggleState>` | | Render another element. The state is `{ pressed, disabled }` |
| `nativeButton` | `boolean` | `true` | Set to `false` when `render` doesn't render a `<button>` |
| …rest | `<button>` props | | `disabled`, `onClick`, `aria-label`, … (`type` is always `"button"`) |

It sets `aria-pressed`, plus `data-pressed` while pressed, `data-disabled` and `data-icon-only`. Style the pressed look with `data-pressed:`. The ripple is skipped when `onClick` calls `preventDefault()`.

```tsx
<BaseToggle
  iconOnly
  aria-label="Favorite"
  className="border border-neutral-400 data-pressed:bg-neutral-700 data-pressed:text-white"
>
  <StarIcon />
</BaseToggle>
```
