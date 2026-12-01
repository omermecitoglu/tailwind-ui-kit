import type { ComponentPropsWithoutRef, ReactNode } from "react";

export type ToastSide = "top" | "bottom" | "left" | "right" | "inline-start" | "inline-end";

export type ToastAlign = "start" | "center" | "end";

export type ToastSwipeDirection = "up" | "down" | "left" | "right";

/** Places a toast against an element instead of stacking it in the viewport. */
export type ToastPositionerOptions = {
  /** The element the toast is placed against. Setting it makes the toast anchored. */
  anchor?: Element | null,
  /** The side of the anchor the toast is placed on. It flips when there's no room. @default "top" */
  side?: ToastSide,
  /** How the toast is aligned to that side. @default "center" */
  align?: ToastAlign,
  /** The gap between the anchor and the toast, in pixels. @default 0 */
  sideOffset?: number,
  /** Moves the toast along the anchor's side, in pixels. @default 0 */
  alignOffset?: number,
  /** The space kept between the toast and the edges of the viewport, in pixels. @default 5 */
  collisionPadding?: number | { top?: number, right?: number, bottom?: number, left?: number },
  /** The minimum distance between an `Arrow` and the toast's corners, in pixels. @default 5 */
  arrowPadding?: number,
  /** Keeps the toast in view while its anchor scrolls out of view. */
  sticky?: boolean,
  /** The CSS `position` of the positioner. @default "absolute" */
  positionMethod?: "absolute" | "fixed",
  /** Stops following the anchor when it moves (e.g. on scroll). */
  disableAnchorTracking?: boolean,
};

/** What a toast is created with. */
export type ToastOptions<Data extends object = object> = {
  /** Adding a toast with an existing `id` updates it in place and restarts its timer. */
  id?: string,
  title?: ReactNode,
  description?: ReactNode,
  /** Any string. It is set as `data-type` on the toast and its parts, e.g. `"success"` or a form message's type. */
  type?: string,
  /** Milliseconds before the toast closes by itself. `0` keeps it open. Defaults to the provider's `timeout`. */
  timeout?: number,
  /**
   * How screen readers announce it: `"low"` politely, `"high"` urgently.
   * @default "low"
   */
  priority?: "low" | "high",
  /** Your own data, e.g. to pick an icon. */
  data?: Data,
  /** Props of `BaseToast.Action`. It renders only when this has `children`. */
  actionProps?: ComponentPropsWithoutRef<"button">,
  /** Called when the toast starts closing. */
  onClose?: () => void,
  /** Called when the toast is removed, after its exit transition. */
  onRemove?: () => void,
  /** Anchors the toast to an element. Only `anchor` is required. */
  positionerProps?: ToastPositionerOptions,
};

/** A toast in the provider's list. `BaseToast.Viewport` passes each one to its children. */
export type ToastObject<Data extends object = object> = Omit<ToastOptions<Data>, "id"> & {
  id: string,
};

/** The fields to change on an existing toast. */
export type ToastUpdate<Data extends object = object> = Omit<ToastOptions<Data>, "id">;

/** A string is a shortcut for `{ description }`. */
export type ToastPromiseOptions<Value, Data extends object = object> = {
  loading: string | ToastUpdate<Data>,
  success: string | ToastUpdate<Data> | ((result: Value) => string | ToastUpdate<Data>),
  error: string | ToastUpdate<Data> | ((error: unknown) => string | ToastUpdate<Data>),
};

/** Creates, updates and closes toasts. */
export type ToastManager<Data extends object = object> = {
  /** Shows a toast and returns its `id`. */
  add: (options: ToastOptions<Data>) => string,
  /** Closes the toast with this `id`, or every toast without one. */
  close: (id?: string) => void,
  /** Changes an existing toast. */
  update: (id: string, updates: ToastUpdate<Data> | ((toast: ToastObject<Data>) => ToastUpdate<Data>)) => void,
  /** Shows a loading toast that turns into a success or error toast when the promise settles. Returns the promise. */
  promise: <Value>(promise: Promise<Value>, options: ToastPromiseOptions<Value, Data>) => Promise<Value>,
};
