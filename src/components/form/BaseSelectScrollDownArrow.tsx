"use client";
import { Select } from "@base-ui/react/select";
import { cn } from "cn";
import type { SelectScrollArrowState } from "./selectTypes";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

type BaseSelectScrollDownArrowProps = ComponentProps<"div"> & {
  render?: RenderProp<"div", SelectScrollArrowState>,
  /** Keeps the arrow in the DOM while the list can't scroll down. */
  keepMounted?: boolean,
};

/**
 * Scrolls the list down while the pointer rests on it. Only rendered while the list can scroll down.
 * Put it in `Popup`, next to `List`. Renders a `<div>` pinned to the popup's bottom edge,
 * hidden from assistive technology. Bring your own icon as children: there's none by default.
 */
const BaseSelectScrollDownArrow = ({ className, children = null, render, ...otherProps }: BaseSelectScrollDownArrowProps) => (
  <Select.ScrollDownArrow
    {...otherProps}
    // Base UI passes the full scroll arrow state, but only types it as `{}`
    render={render as RenderProp<"div">}
    className={cn("bottom-0 left-0 z-1 flex w-full cursor-default items-center justify-center", className)}
  >
    {children}
  </Select.ScrollDownArrow>
);

export default BaseSelectScrollDownArrow;
