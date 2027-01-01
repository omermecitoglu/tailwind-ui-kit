/** Classes for the backdrop of a dialog, alert dialog or drawer: a fixed, full-screen black overlay that fades, at `z-50`. */
export const backdropClassNames = [
  "fixed",
  "inset-0",
  "z-50",
  "min-h-dvh",
  "bg-black",
  "opacity-20",
  "transition-all",
  "duration-150",
  "data-ending-style:opacity-0",
  "data-starting-style:opacity-0",
  "dark:opacity-70",
  "motion-reduce:transition-none",
  "supports-[-webkit-touch-callout:none]:absolute",
];
