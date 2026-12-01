"use client";
import { Menu } from "@base-ui/react/menu";
import { type MenuHandle, toBaseUIHandle } from "./createMenuHandle";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

export type MenuTriggerState = {
  disabled: boolean,
  /** Whether the menu is open and was opened by this trigger. */
  open: boolean,
};

type BaseMenuTriggerProps<Payload = unknown> = ComponentProps<"button"> & {
  render?: RenderProp<"button", MenuTriggerState>,
  /** Connects a trigger placed outside its `BaseMenu`. Create one with `createMenuHandle()`. */
  handle?: MenuHandle<Payload>,
  /** Passed to the menu's function children when this trigger opens it. */
  payload?: Payload,
  /** Also opens the menu when the trigger is hovered. */
  openOnHover?: boolean,
  /** With `openOnHover`, the wait before opening, in milliseconds. @default 100 */
  delay?: number,
  /** With `openOnHover`, the wait before closing, in milliseconds. @default 0 */
  closeDelay?: number,
  /** Set to `false` when `render` doesn't render a `<button>`. */
  nativeButton?: boolean,
};

/** A button that opens the menu. Renders a `<button>`, with `data-popup-open` while its menu is open. */
const BaseMenuTrigger = <Payload,>({ handle, ...otherProps }: BaseMenuTriggerProps<Payload>) => (
  <Menu.Trigger {...otherProps} handle={handle && toBaseUIHandle(handle) as Menu.Handle<Payload>} />
);

export default BaseMenuTrigger;
