import { PreviewCard } from "@base-ui/react/preview-card";

/** Carries a handle's payload type. Type-only: it doesn't exist at runtime. */
declare const payloadType: unique symbol;

/**
 * Opens and closes a preview card from anywhere: from triggers outside the preview card and from code.
 * Create one with `createPreviewCardHandle()` and pass it to `BasePreviewCard` and its triggers.
 *
 * A preview card is placed against a trigger, so it can only be opened through one: there is no `openWithPayload`.
 * Calls are ignored while no `BasePreviewCard` with this handle is mounted.
 * Call the methods from event handlers or effects, never during render.
 */
export type PreviewCardHandle<Payload = unknown> = {
  /** Opens the preview card on the trigger with this `id`. The trigger must use the same handle. */
  open: (triggerId: string) => void,
  close: () => void,
  /** Whether the preview card is open. `false` while no `BasePreviewCard` with this handle is mounted. */
  readonly isOpen: boolean,
  /** Types the payload of triggers and of `BasePreviewCard`'s function children. Never set. */
  readonly [payloadType]?: Payload,
};

const baseUIHandles = new WeakMap<object, object>();

/**
 * Returns the Base UI handle behind a kit handle. Internal: not exported to apps.
 * Its return type doesn't name Base UI so the declaration files don't either. Callers cast it.
 */
export function toBaseUIHandle<Payload>(handle: PreviewCardHandle<Payload>) {
  return baseUIHandles.get(handle);
}

/**
 * Creates a handle to open a preview card from triggers outside it, or from code.
 * Pass the payload type to type the payload of triggers and of `BasePreviewCard`'s function children.
 */
export default function createPreviewCardHandle<Payload = unknown>(): PreviewCardHandle<Payload> {
  const baseUIHandle = PreviewCard.createHandle<Payload>();
  const handle: PreviewCardHandle<Payload> = {
    open: triggerId => baseUIHandle.open(triggerId),
    close: () => baseUIHandle.close(),
    get isOpen() {
      return baseUIHandle.isOpen;
    },
  };
  baseUIHandles.set(handle, baseUIHandle);
  return handle;
}
