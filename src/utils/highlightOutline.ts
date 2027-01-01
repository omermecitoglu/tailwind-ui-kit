/**
 * Classes for a list item that can be highlighted (menu, select, combobox and autocomplete items): no outline,
 * except around the highlighted item in forced-colors mode, where its background color is overridden.
 * `outline-solid` is needed because `outline-none` also turns off a later `outline-2`.
 */
const highlightOutline = [
  "outline-none",
  "forced-colors:data-highlighted:outline-2",
  "forced-colors:data-highlighted:-outline-offset-2",
  "forced-colors:data-highlighted:outline-solid",
];

export default highlightOutline;
