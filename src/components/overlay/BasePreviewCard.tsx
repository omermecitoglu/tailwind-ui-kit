"use client";
import { PreviewCard } from "@base-ui/react/preview-card";
import BasePreviewCardArrow from "./BasePreviewCardArrow";
import BasePreviewCardPopup from "./BasePreviewCardPopup";
import BasePreviewCardTrigger from "./BasePreviewCardTrigger";
import BasePreviewCardViewport from "./BasePreviewCardViewport";
import { type PreviewCardHandle, toBaseUIHandle } from "./createPreviewCardHandle";
import type { ComponentProps, ReactNode, RefObject } from "react";

/** Imperative actions, through `actionsRef`. */
export type PreviewCardActions = {
  /** Closes the preview card. */
  close: () => void,
};

type BasePreviewCardProps<Payload = unknown> = {
  open?: boolean,
  defaultOpen?: boolean,
  /** Called with the new state and the DOM event that changed it (none when it was changed from code). */
  onOpenChange?: (open: boolean, event: Event | undefined) => void,
  /** Called after the open or close transition ends. */
  onOpenChangeComplete?: (open: boolean) => void,
  /** Imperative actions, e.g. `actionsRef.current?.close()`. */
  actionsRef?: RefObject<PreviewCardActions | null>,
  /**
   * Connects triggers placed outside the preview card, and opens it from code.
   * Create one with `createPreviewCardHandle()`.
   */
  handle?: PreviewCardHandle<Payload>,
  /** The `id` of the trigger the preview card belongs to, for a controlled preview card with several triggers. */
  triggerId?: string | null,
  /** The `id` of the trigger an initially open preview card belongs to. */
  defaultTriggerId?: string | null,
  /** The preview card's parts, or a function that gets the payload of the trigger that opened it. */
  children?: ReactNode | ((context: { payload: Payload | undefined }) => ReactNode),
};

/** Groups the parts of a preview card and holds its open state. Renders no element. */
const BasePreviewCard = <Payload,>({ handle, onOpenChange, ...otherProps }: BasePreviewCardProps<Payload>) => (
  <PreviewCard.Root
    {...otherProps as ComponentProps<typeof PreviewCard.Root<Payload>>}
    handle={handle && toBaseUIHandle(handle) as PreviewCard.Handle<Payload>}
    onOpenChange={onOpenChange && ((open, details) => onOpenChange(open, details.event))}
  />
);

export default Object.assign(BasePreviewCard, {
  Trigger: BasePreviewCardTrigger,
  Popup: BasePreviewCardPopup,
  Arrow: BasePreviewCardArrow,
  Viewport: BasePreviewCardViewport,
});
