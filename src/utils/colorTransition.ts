/* eslint-disable @stylistic/max-len -- Tailwind arbitrary values can't be split */
/**
 * `transition-colors` without the outline color. An unfocused outline has the text color, so with a transition
 * it would flash in that color on focus, before it reaches its own (#197).
 */
const colorTransition = "transition-[color,background-color,border-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to]";

export default colorTransition;
