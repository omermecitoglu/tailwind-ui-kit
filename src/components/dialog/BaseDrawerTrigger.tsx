"use client";
import { Drawer } from "@base-ui/react/drawer";
import { toBaseUIHandle } from "./createDialogHandle";
import type { DialogTriggerState } from "./BaseDialogTrigger";
import type { DrawerHandle } from "./createDrawerHandle";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

export type BaseDrawerTriggerProps<Payload = unknown> = ComponentProps<"button"> & {
  render?: RenderProp<"button", DialogTriggerState>,
  /** Connects a trigger placed outside its `BaseDrawer`. Create one with `createDrawerHandle()`. */
  handle?: DrawerHandle<Payload>,
  /** Passed to the drawer's function children when this trigger opens it. */
  payload?: Payload,
  /** Set to `false` when `render` doesn't render a `<button>`. */
  nativeButton?: boolean,
};

/** A button that opens the drawer. Renders a `<button>`, with `data-popup-open` while its drawer is open. */
const BaseDrawerTrigger = <Payload,>({ handle, ...otherProps }: BaseDrawerTriggerProps<Payload>) => (
  <Drawer.Trigger {...otherProps} handle={handle && toBaseUIHandle(handle) as Drawer.Handle<Payload>} />
);

export default BaseDrawerTrigger;
