"use client";
import { Toast } from "@base-ui/react/toast";
import type { ToastManager, ToastObject } from "./toastTypes";

export type UseToastReturn<Data extends object = object> = ToastManager<Data> & {
  /** The toasts that are shown (or still transitioning out), newest first. */
  toasts: ToastObject<Data>[],
};

/** Shows, updates and closes toasts. Call it inside `BaseToastProvider`. */
export default function useToast<Data extends object = object>(): UseToastReturn<Data> {
  return Toast.useToastManager() as unknown as UseToastReturn<Data>;
}
