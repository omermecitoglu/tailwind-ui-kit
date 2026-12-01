import { Toast } from "@base-ui/react/toast";
import type { ToastManager } from "./toastTypes";

/**
 * Creates a toast manager to show toasts from outside React (e.g. a fetch wrapper).
 * Pass it to `BaseToastProvider`'s `manager`. Calls are ignored while no provider uses it.
 */
export default function createToastManager<Data extends object = object>(): ToastManager<Data> {
  // Base UI's manager already has the kit's shape. `BaseToastProvider` passes it back to Base UI
  return Toast.createToastManager() as unknown as ToastManager<Data>;
}
