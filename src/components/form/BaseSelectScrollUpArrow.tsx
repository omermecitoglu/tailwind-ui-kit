"use client";
import { Select } from "@base-ui/react/select";
import { cn } from "cn";
import type { SelectScrollArrowState } from "./selectTypes";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

type BaseSelectScrollUpArrowProps = ComponentProps<"div"> & {
  render?: RenderProp<"div", SelectScrollArrowState>,
  /** Keeps the arrow in the DOM while the list can't scroll up. */
  keepMounted?: boolean,
};

/**
 * Scrolls the list up while the pointer rests on it. Only rendered while the list can scroll up.
 * Put it in `Popup`, next to `List`. Renders a `<div>` pinned to the popup's top edge,
 * hidden from assistive technology. Bring your own icon as children: there's none by default.
 */
const BaseSelectScrollUpArrow = ({ className, children = null, render, ...otherProps }: BaseSelectScrollUpArrowProps) => (
  <Select.ScrollUpArrow
    {...otherProps}
    // Base UI passes the full scroll arrow state, but only types it as `{}`
    render={render as RenderProp<"div">}
    className={cn("top-0 left-0 z-1 flex w-full cursor-default items-center justify-center", className)}
  >
    {children}
  </Select.ScrollUpArrow>
);

export default BaseSelectScrollUpArrow;
