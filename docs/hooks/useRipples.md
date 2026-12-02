# `useRipples`

Import from `@omer-x/tailwind-ui-kit/hooks`. See the [README](../../README.md) for setup, theming and the other components.

The ripple effect of `BaseButton` and `BaseToggle`, for your own clickable elements. Returns `[handleClick, ripples]`: call `handleClick` from `onClick` and render `ripples` inside the element.

- The element needs `relative` (the ripples are positioned absolutely and clipped to its rounded corners).
- Ripples use `bg-current`, so they follow the text color. They grow from the click point until they cover the whole element, start from the center on keyboard clicks, and are not rendered at all when the user prefers reduced motion.

```tsx
import { useRipples } from "@omer-x/tailwind-ui-kit/hooks";

const Chip = ({ children, onClick, ...props }: ComponentProps<"button">) => {
  const [handleRipple, ripples] = useRipples();
  return (
    <button
      {...props}
      className="relative rounded-full px-3 py-1"
      onClick={event => { handleRipple(event); onClick?.(event); }}
    >
      {children}
      {ripples}
    </button>
  );
};
```
