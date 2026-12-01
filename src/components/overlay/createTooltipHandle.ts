import { Tooltip } from "@base-ui/react/tooltip";

/** Carries a handle's payload type. Type-only: it doesn't exist at runtime. */
declare const payloadType: unique symbol;

/**
 * Opens and closes a tooltip from anywhere: from triggers outside the tooltip and from code.
 * Create one with `createTooltipHandle()` and pass it to `BaseTooltip` and its triggers.
 *
 * A tooltip is placed against a trigger, so it can only be opened through one: there is no `openWithPayload`.
 * Calls are ignored while no `BaseTooltip` with this handle is mounted.
 * Call the methods from event handlers or effects, never during render.
 */
export type TooltipHandle<Payload = unknown> = {
  /** Opens the tooltip on the trigger with this `id`. The trigger must use the same handle. */
  open: (triggerId: string) => void,
  close: () => void,
  /** Whether the tooltip is open. `false` while no `BaseTooltip` with this handle is mounted. */
  readonly isOpen: boolean,
  /** Types the payload of triggers and of `BaseTooltip`'s function children. Never set. */
  readonly [payloadType]?: Payload,
};

const baseUIHandles = new WeakMap<object, object>();

/**
 * Returns the Base UI handle behind a kit handle. Internal: not exported to apps.
 * Its return type doesn't name Base UI so the declaration files don't either. Callers cast it.
 */
export function toBaseUIHandle<Payload>(handle: TooltipHandle<Payload>) {
  return baseUIHandles.get(handle);
}

/**
 * Creates a handle to open a tooltip from triggers outside it, or from code.
 * Pass the payload type to type the payload of triggers and of `BaseTooltip`'s function children.
 */
export default function createTooltipHandle<Payload = unknown>(): TooltipHandle<Payload> {
  const baseUIHandle = Tooltip.createHandle<Payload>();
  const handle: TooltipHandle<Payload> = {
    open: triggerId => baseUIHandle.open(triggerId),
    close: () => baseUIHandle.close(),
    get isOpen() {
      return baseUIHandle.isOpen;
    },
  };
  baseUIHandles.set(handle, baseUIHandle);
  return handle;
}
