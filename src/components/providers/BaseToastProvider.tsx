"use client";
import { Toast } from "@base-ui/react/toast";
import type { ToastManager } from "../feedback/toastTypes";
import type { ComponentProps, ReactNode } from "react";

type BaseToastProviderProps<Data extends object> = {
  children?: ReactNode,
  /**
   * Milliseconds before a toast closes by itself. `0` keeps toasts open until they are closed.
   * @default 5000
   */
  timeout?: number,
  /**
   * The most toasts shown at once. Older ones get `data-limited` (the kit hides them).
   * @default 3
   */
  limit?: number,
  /** Shows the toasts of a manager made with `createToastManager()`, e.g. to add toasts from outside React. */
  manager?: ToastManager<Data>,
};

type BaseUIToastManager = ComponentProps<typeof Toast.Provider>["toastManager"];

/**
 * Holds the toasts of an app (or a part of it). `useToast` and `BaseToast.Viewport` work inside it.
 * Renders no element.
 */
const BaseToastProvider = <Data extends object = object>({ manager, ...otherProps }: BaseToastProviderProps<Data>) => (
  <Toast.Provider {...otherProps} toastManager={manager as BaseUIToastManager} />
);

export default BaseToastProvider;
