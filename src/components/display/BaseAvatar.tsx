"use client";
import { Avatar } from "@base-ui/react/avatar";
import { cn } from "cn";
import BaseAvatarFallback from "./BaseAvatarFallback";
import BaseAvatarImage from "./BaseAvatarImage";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

export type AvatarImageLoadingStatus = "idle" | "loading" | "loaded" | "error";

export type AvatarState = {
  /** Whether the image is loading, shown, or failed (`"idle"` when there is none). */
  imageLoadingStatus: AvatarImageLoadingStatus,
};

type BaseAvatarProps = ComponentProps<"span"> & {
  render?: RenderProp<"span", AvatarState>,
  size?: "lg" | "md" | "sm" | "xs",
};

/**
 * A round box for a profile picture, initials or a fallback icon. Renders a `<span>`.
 * Put a `BaseAvatar.Image` and a `BaseAvatar.Fallback` inside it.
 */
const BaseAvatar = ({ size = "md", className, ...otherProps }: BaseAvatarProps) => (
  <Avatar.Root
    {...otherProps}
    className={cn({
      "size-12 text-lg": size === "lg",
      "size-10 text-base": size === "md",
      "size-8 text-sm": size === "sm",
      "size-6 text-xs": size === "xs",
    }, [
      "relative",
      "inline-flex",
      "shrink-0",
      "items-center",
      "justify-center",
      "overflow-hidden",
      "rounded-full",
      "align-middle",
      "select-none",
    ], className)}
  />
);

export default Object.assign(BaseAvatar, {
  Image: BaseAvatarImage,
  Fallback: BaseAvatarFallback,
});
