import { Menu } from "@base-ui/react/menu";

/** Carries a handle's payload type. Type-only: it doesn't exist at runtime. */
declare const payloadType: unique symbol;

/**
 * Opens and closes a menu from anywhere: from triggers outside the menu and from code.
 * Create one with `createMenuHandle()` and pass it to `BaseMenu` and its triggers.
 *
 * A menu is placed against a trigger, so it can only be opened through one: there is no `openWithPayload`.
 * Calls are ignored while no `BaseMenu` with this handle is mounted.
 * Call the methods from event handlers or effects, never during render.
 */
export type MenuHandle<Payload = unknown> = {
  /** Opens the menu as if the trigger with this `id` was pressed. The trigger must use the same handle. */
  open: (triggerId: string) => void,
  close: () => void,
  /** Whether the menu is open. `false` while no `BaseMenu` with this handle is mounted. */
  readonly isOpen: boolean,
  /** Types the payload of triggers and of `BaseMenu`'s function children. Never set. */
  readonly [payloadType]?: Payload,
};

const baseUIHandles = new WeakMap<object, object>();

/**
 * Returns the Base UI handle behind a kit handle. Internal: not exported to apps.
 * Its return type doesn't name Base UI so the declaration files don't either. Callers cast it.
 */
export function toBaseUIHandle<Payload>(handle: MenuHandle<Payload>) {
  return baseUIHandles.get(handle);
}

/**
 * Creates a handle to open a menu from triggers outside it, or from code.
 * Pass the payload type to type the payload of triggers and of `BaseMenu`'s function children.
 */
export default function createMenuHandle<Payload = unknown>(): MenuHandle<Payload> {
  const baseUIHandle = Menu.createHandle<Payload>();
  const handle: MenuHandle<Payload> = {
    open: triggerId => baseUIHandle.open(triggerId),
    close: () => baseUIHandle.close(),
    get isOpen() {
      return baseUIHandle.isOpen;
    },
  };
  baseUIHandles.set(handle, baseUIHandle);
  return handle;
}
