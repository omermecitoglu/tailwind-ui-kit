import { Popover } from "@base-ui/react/popover";

/** Carries a handle's payload type. Type-only: it doesn't exist at runtime. */
declare const payloadType: unique symbol;

/**
 * Opens and closes a popover from anywhere: from triggers outside the popover and from code.
 * Create one with `createPopoverHandle()` and pass it to `BasePopover` and its triggers.
 *
 * A popover is placed against a trigger, so it can only be opened through one: there is no `openWithPayload`.
 * Calls are ignored while no `BasePopover` with this handle is mounted.
 * Call the methods from event handlers or effects, never during render.
 */
export type PopoverHandle<Payload = unknown> = {
  /** Opens the popover on the trigger with this `id`. The trigger must use the same handle. */
  open: (triggerId: string) => void,
  close: () => void,
  /** Whether the popover is open. `false` while no `BasePopover` with this handle is mounted. */
  readonly isOpen: boolean,
  /** Types the payload of triggers and of `BasePopover`'s function children. Never set. */
  readonly [payloadType]?: Payload,
};

const baseUIHandles = new WeakMap<object, object>();

/**
 * Returns the Base UI handle behind a kit handle. Internal: not exported to apps.
 * Its return type doesn't name Base UI so the declaration files don't either. Callers cast it.
 */
export function toBaseUIHandle<Payload>(handle: PopoverHandle<Payload>) {
  return baseUIHandles.get(handle);
}

/**
 * Creates a handle to open a popover from triggers outside it, or from code.
 * Pass the payload type to type the payload of triggers and of `BasePopover`'s function children.
 */
export default function createPopoverHandle<Payload = unknown>(): PopoverHandle<Payload> {
  const baseUIHandle = Popover.createHandle<Payload>();
  const handle: PopoverHandle<Payload> = {
    open: triggerId => baseUIHandle.open(triggerId),
    close: () => baseUIHandle.close(),
    get isOpen() {
      return baseUIHandle.isOpen;
    },
  };
  baseUIHandles.set(handle, baseUIHandle);
  return handle;
}
