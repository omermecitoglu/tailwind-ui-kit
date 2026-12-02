"use client";
import { PreviewCard } from "@base-ui/react/preview-card";
import type { PreviewCardInstant } from "./BasePreviewCardPopup";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

export type PreviewCardViewportState = {
  /** The direction the new trigger is in, relative to the previous one (e.g. `"right"`). */
  activationDirection: string | undefined,
  /** Whether the content is changing from one trigger's to another's. */
  transitioning: boolean,
  instant: PreviewCardInstant,
};

type BasePreviewCardViewportProps = ComponentProps<"div"> & {
  render?: RenderProp<"div", PreviewCardViewportState>,
};

/**
 * Animates the popup's content when one preview card is opened by several triggers and its content depends
 * on the trigger. Wrap the content in it, inside the popup. Renders a `<div>`, with
 * `data-activation-direction` and `data-transitioning`.
 */
const BasePreviewCardViewport = (props: BasePreviewCardViewportProps) => <PreviewCard.Viewport {...props} />;

export default BasePreviewCardViewport;
