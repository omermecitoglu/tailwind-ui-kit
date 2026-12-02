"use client";
import { Avatar } from "@base-ui/react/avatar";
import { cn } from "cn";
import type { AvatarImageLoadingStatus, AvatarState } from "./BaseAvatarRoot";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

export type AvatarImageState = AvatarState & {
  /** `"starting"` while the image appears, `"ending"` while it disappears. */
  transitionStatus: "starting" | "ending" | "idle" | undefined,
};

type BaseAvatarImageProps = ComponentProps<"img"> & {
  render?: RenderProp<"img", AvatarImageState>,
  /** Called when the image starts loading, loads or fails. */
  onLoadingStatusChange?: (status: AvatarImageLoadingStatus) => void,
  /**
   * Keeps the `<img>` in the DOM and loads it in place instead of preloading it,
   * for `loading="lazy"` or an optimized image component such as `next/image`.
   */
  keepMounted?: boolean,
};

/**
 * The avatar's picture, covering it. Renders an `<img>` once it has loaded,
 * so the fallback shows while it loads or when it fails.
 */
const BaseAvatarImage = ({ className, ...otherProps }: BaseAvatarImageProps) => (
  <Avatar.Image
    {...otherProps}
    className={cn("size-full", "object-cover", className)}
  />
);

export default BaseAvatarImage;
