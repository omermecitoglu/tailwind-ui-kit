import { cloneElement, isValidElement } from "react";
import type { IntrinsicTag, RenderProp } from "./render";

/**
 * Base UI only joins the `className` of a `render` element with the part's own, so conflicting
 * Tailwind classes would win by their order in the CSS. Takes it out of the element so the caller
 * can pass it to `cn` instead, last so it wins (#14). Internal: not exported to apps.
 */
export function splitClassName<Tag extends IntrinsicTag, State>(render: RenderProp<Tag, State> | undefined) {
  if (!isValidElement<{ className?: string }>(render) || !render.props.className) return { render, className: undefined };
  return { render: cloneElement(render, { className: undefined }), className: render.props.className };
}
