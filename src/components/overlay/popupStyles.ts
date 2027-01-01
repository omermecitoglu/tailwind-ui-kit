/**
 * Classes for the popup of an anchored overlay (Tooltip, Popover, Preview Card): it scales and fades from
 * its anchor, and skips the transition while `data-instant`.
 */
export const popupTransitionClassNames = [
  "origin-(--transform-origin)",
  "transition-[scale,opacity]",
  "duration-100",
  "ease-out",
  "data-ending-style:scale-95",
  "data-ending-style:opacity-0",
  "data-starting-style:scale-95",
  "data-starting-style:opacity-0",
  "data-instant:transition-none",
  "motion-reduce:transition-none",
];
