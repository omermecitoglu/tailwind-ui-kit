import { cn } from "cn";

/**
 * The open/close transition shared by the disclosure panels (Accordion, Collapsible).
 * Each panel maps Base UI's own height variable onto `--disclosure-panel-height`.
 * The panel animates its height, so padding belongs on an element inside it.
 */
const panelTransition = cn(
  "h-(--disclosure-panel-height)",
  "overflow-hidden",
  "transition-[height]",
  "duration-150",
  "ease-out",
  "data-ending-style:h-0",
  "data-starting-style:h-0",
  "motion-reduce:transition-none",
  // `hidden="until-found"` must stay findable by the browser's page search
  "[&[hidden]:not([hidden=until-found])]:hidden",
);

export default panelTransition;
