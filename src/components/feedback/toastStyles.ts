/* eslint-disable @stylistic/max-len -- Tailwind arbitrary values can't be split */
// Toasts in the viewport stack from its bottom edge: the newest one in front, the older ones peeking above it.
// Hovering or focusing the viewport expands the stack. Base UI sets the `--toast-*` variables.
export const stackedToastClassName = [
  "absolute",
  "right-0",
  "bottom-0",
  "w-full",
  "origin-bottom",
  "select-none",
  "[--gap:0.75rem]",
  "[--peek:0.75rem]",
  "[--scale:max(0,1-var(--toast-index)*0.1)]",
  "[--shrink:calc(1-var(--scale))]",
  "[--height:var(--toast-frontmost-height,var(--toast-height))]",
  "[--offset-y:calc(var(--toast-offset-y)*-1-var(--toast-index)*var(--gap)+var(--toast-swipe-movement-y))]",
  "z-[calc(1000-var(--toast-index))]",
  "h-(--height)",
  "data-expanded:h-(--toast-height)",
  "[transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--toast-swipe-movement-y)-var(--toast-index)*var(--peek)-var(--shrink)*var(--height)))_scale(var(--scale))]",
  "data-expanded:[transform:translateX(var(--toast-swipe-movement-x))_translateY(var(--offset-y))]",
  // Keeps the stack expanded while the pointer crosses the gap between two toasts
  "after:absolute",
  "after:top-full",
  "after:left-0",
  "after:h-[calc(var(--gap)+1px)]",
  "after:w-full",
  "after:content-['']",
  "transition-[transform,opacity,height]",
  "duration-500",
  "ease-[cubic-bezier(0.22,1,0.36,1)]",
  "motion-reduce:transition-none",
  "data-limited:opacity-0",
  "data-starting-style:[transform:translateY(150%)]",
  "data-ending-style:opacity-0",
  "[&[data-ending-style]:not([data-limited]):not([data-swipe-direction])]:[transform:translateY(150%)]",
  "data-ending-style:data-[swipe-direction=down]:[transform:translateY(calc(var(--toast-swipe-movement-y)+150%))]",
  "data-ending-style:data-[swipe-direction=up]:[transform:translateY(calc(var(--toast-swipe-movement-y)-150%))]",
  "data-ending-style:data-[swipe-direction=left]:[transform:translateX(calc(var(--toast-swipe-movement-x)-150%))_translateY(var(--offset-y))]",
  "data-ending-style:data-[swipe-direction=right]:[transform:translateX(calc(var(--toast-swipe-movement-x)+150%))_translateY(var(--offset-y))]",
];

// Anchored toasts sit in a positioner next to their anchor, so they only fade and scale in and out
export const anchoredToastClassName = [
  "origin-(--transform-origin)",
  "transition-[scale,opacity]",
  "duration-150",
  "data-ending-style:scale-90",
  "data-ending-style:opacity-0",
  "data-starting-style:scale-90",
  "data-starting-style:opacity-0",
  "motion-reduce:transition-none",
];
