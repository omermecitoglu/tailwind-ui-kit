import { Dialog } from "@base-ui/react/dialog";

/**
 * Opens and closes a dialog from anywhere: from triggers outside the dialog and from code.
 * Create one with `createDialogHandle()` and pass it to `BaseDialog` and its triggers.
 *
 * Calls are ignored while no `BaseDialog` with this handle is mounted.
 * Call the methods from event handlers or effects, never during render.
 */
export type DialogHandle<Payload = unknown> = {
  /** Opens the dialog. Give a trigger's `id` to open it as if that trigger was pressed. */
  open: (triggerId?: string | null) => void,
  /** Opens the dialog with a payload, which `BaseDialog`'s function children receive. */
  openWithPayload: (payload: Payload) => void,
  close: () => void,
  /** Whether the dialog is open. `false` while no `BaseDialog` with this handle is mounted. */
  readonly isOpen: boolean,
};

const baseUIHandles = new WeakMap<object, object>();

/** The parts of a Base UI handle the kit uses, typed without naming Base UI. */
type BaseUIHandleLike<Payload> = {
  open: (triggerId: string | null) => void,
  openWithPayload: (payload: Payload) => void,
  close: () => void,
  readonly isOpen: boolean,
};

/** Wraps a Base UI dialog or alert dialog handle in a kit handle. Internal: not exported to apps. */
export function toKitHandle<Payload>(baseUIHandle: BaseUIHandleLike<Payload>): DialogHandle<Payload> {
  const handle: DialogHandle<Payload> = {
    open: (triggerId = null) => baseUIHandle.open(triggerId),
    openWithPayload: payload => baseUIHandle.openWithPayload(payload),
    close: () => baseUIHandle.close(),
    get isOpen() {
      return baseUIHandle.isOpen;
    },
  };
  baseUIHandles.set(handle, baseUIHandle);
  return handle;
}

/**
 * Returns the Base UI handle behind a kit handle. Internal: not exported to apps.
 * Its return type doesn't name Base UI so the declaration files don't either. Callers cast it.
 */
export function toBaseUIHandle(handle: DialogHandle<never>) {
  return baseUIHandles.get(handle);
}

/**
 * Creates a handle to open a dialog from triggers outside it, or from code.
 * Pass the payload type to type the payload of triggers and `openWithPayload`.
 */
export default function createDialogHandle<Payload = unknown>(): DialogHandle<Payload> {
  return toKitHandle(Dialog.createHandle<Payload>());
}
