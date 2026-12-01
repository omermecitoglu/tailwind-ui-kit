import { Drawer } from "@base-ui/react/drawer";
import { type DialogHandle, toKitHandle } from "./createDialogHandle";

/**
 * Opens and closes a drawer from anywhere: from triggers outside the drawer and from code.
 * Create one with `createDrawerHandle()` and pass it to `BaseDrawer` and its triggers.
 *
 * Calls are ignored while no `BaseDrawer` with this handle is mounted.
 * Call the methods from event handlers or effects, never during render.
 */
export type DrawerHandle<Payload = unknown> = DialogHandle<Payload>;

/**
 * Creates a handle to open a drawer from triggers outside it, or from code.
 * Pass the payload type to type the payload of triggers and `openWithPayload`.
 */
export default function createDrawerHandle<Payload = unknown>(): DrawerHandle<Payload> {
  return toKitHandle(Drawer.createHandle<Payload>());
}
