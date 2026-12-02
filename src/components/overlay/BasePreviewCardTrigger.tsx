"use client";
import { PreviewCard } from "@base-ui/react/preview-card";
import { type PreviewCardHandle, toBaseUIHandle } from "./createPreviewCardHandle";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

export type PreviewCardTriggerState = {
  /** Whether the preview card is open and was opened by this trigger. */
  open: boolean,
};

type BasePreviewCardTriggerProps<Payload = unknown> = ComponentProps<"a"> & {
  /** Use it to render your router's link, e.g. `render={<Link href="/users/ada" />}`. */
  render?: RenderProp<"a", PreviewCardTriggerState>,
  /** Connects a trigger placed outside its `BasePreviewCard`. Create one with `createPreviewCardHandle()`. */
  handle?: PreviewCardHandle<Payload>,
  /** Passed to the preview card's function children when this trigger opens it. */
  payload?: Payload,
  /** The wait before opening on hover or focus, in milliseconds. @default 600 */
  delay?: number,
  /** The wait before closing, in milliseconds. @default 300 */
  closeDelay?: number,
};

/**
 * The link the preview card belongs to. Hovering or focusing it opens the preview card, and it still navigates on click.
 * Renders an `<a>`, with `data-popup-open` while its preview card is open.
 */
const BasePreviewCardTrigger = <Payload,>({ handle, ...otherProps }: BasePreviewCardTriggerProps<Payload>) => (
  <PreviewCard.Trigger {...otherProps} handle={handle && toBaseUIHandle(handle) as PreviewCard.Handle<Payload>} />
);

export default BasePreviewCardTrigger;
