"use client";
import { Drawer } from "@base-ui/react/drawer";
import DrawerProvider from "../providers/DrawerProvider";
import BaseDialogClose from "./BaseDialogClose";
import BaseDialogDescription from "./BaseDialogDescription";
import BaseDialogTitle from "./BaseDialogTitle";
import BaseDrawerContent from "./BaseDrawerContent";
import BaseDrawerIndent from "./BaseDrawerIndent";
import BaseDrawerIndentBackground from "./BaseDrawerIndentBackground";
import BaseDrawerPopup from "./BaseDrawerPopup";
import BaseDrawerSwipeArea from "./BaseDrawerSwipeArea";
import BaseDrawerTrigger from "./BaseDrawerTrigger";
import { toBaseUIHandle } from "./createDialogHandle";
import { type DrawerSnapPoint, type DrawerSwipeDirection, DrawerSwipeDirectionContext } from "./drawerContext";
import type { DrawerHandle } from "./createDrawerHandle";
import type { ReactNode } from "react";

type BaseDrawerProps<Payload = unknown> = {
  open?: boolean,
  defaultOpen?: boolean,
  /** Called with the new state and the DOM event that changed it (none when it was changed from code). */
  onOpenChange?: (open: boolean, event: Event | undefined) => void,
  /** Called after the open or close transition ends. */
  onOpenChangeComplete?: (open: boolean) => void,
  /**
   * - `true`: focus is trapped, page scroll is locked and the rest of the page ignores the pointer.
   * - `false`: the rest of the page stays usable.
   * - `"trap-focus"`: focus is trapped, but the page scrolls and takes pointer input.
   * @default true
   */
  modal?: boolean | "trap-focus",
  /** Keeps the drawer open on outside presses (and, for a non-modal drawer, when focus leaves it). */
  disablePointerDismissal?: boolean,
  /**
   * The swipe direction that dismisses the drawer. It also picks the edge the drawer sits on.
   * @default "down"
   */
  swipeDirection?: DrawerSwipeDirection,
  /** Heights the drawer rests at, for `up` / `down` drawers. `1` is the full height. */
  snapPoints?: DrawerSnapPoint[],
  /** The snap point the drawer rests at, for a controlled drawer. */
  snapPoint?: DrawerSnapPoint | null,
  /** The snap point the drawer opens at. Defaults to the first one. */
  defaultSnapPoint?: DrawerSnapPoint | null,
  /** Called with the new snap point and the DOM event that changed it (none when it was changed from code). */
  onSnapPointChange?: (snapPoint: DrawerSnapPoint | null, event: Event | undefined) => void,
  /** Moves to the next snap point only, even after a fast swipe. */
  snapToSequentialPoints?: boolean,
  /** Connects triggers placed outside the drawer, and opens it from code. Create one with `createDrawerHandle()`. */
  handle?: DrawerHandle<Payload>,
  /** The `id` of the trigger the drawer belongs to, for a controlled drawer with several triggers. */
  triggerId?: string | null,
  /** The `id` of the trigger an initially open drawer belongs to. */
  defaultTriggerId?: string | null,
  /** The drawer's parts, or a function that gets the payload of the trigger that opened it. */
  children?: ReactNode | ((context: { payload: Payload | undefined }) => ReactNode),
};

/** Groups the parts of a drawer: a panel that slides in from an edge and is swiped away. Renders no element. */
const BaseDrawer = <Payload,>({
  swipeDirection = "down",
  handle,
  onOpenChange,
  onSnapPointChange,
  ...otherProps
}: BaseDrawerProps<Payload>) => (
  <DrawerSwipeDirectionContext value={swipeDirection}>
    <Drawer.Root
      {...otherProps}
      swipeDirection={swipeDirection}
      handle={handle && toBaseUIHandle(handle) as Drawer.Handle<Payload>}
      onOpenChange={onOpenChange && ((open, details) => onOpenChange(open, details.event))}
      onSnapPointChange={onSnapPointChange && ((snapPoint, details) => onSnapPointChange(snapPoint, details.event))}
    />
  </DrawerSwipeDirectionContext>
);

// Base UI's drawer shares Title, Description and Close with its dialog, so the kit shares them too
export default Object.assign(BaseDrawer, {
  Provider: DrawerProvider,
  IndentBackground: BaseDrawerIndentBackground,
  Indent: BaseDrawerIndent,
  Trigger: BaseDrawerTrigger,
  SwipeArea: BaseDrawerSwipeArea,
  Popup: BaseDrawerPopup,
  Content: BaseDrawerContent,
  Title: BaseDialogTitle,
  Description: BaseDialogDescription,
  Close: BaseDialogClose,
});
