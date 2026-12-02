"use client";
import { Avatar } from "@base-ui/react/avatar";
import { cn } from "cn";
import type { AvatarState } from "./BaseAvatarRoot";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

type BaseAvatarFallbackProps = ComponentProps<"span"> & {
  render?: RenderProp<"span", AvatarState>,
  /** Waits this many milliseconds before showing, so fast images don't flash it. */
  delay?: number,
};

/**
 * Shown when the image is missing, still loading or failed, e.g. initials or an icon.
 * Renders a `<span>` that fills the avatar and centers its content.
 */
const BaseAvatarFallback = ({ className, ...otherProps }: BaseAvatarFallbackProps) => (
  <Avatar.Fallback
    {...otherProps}
    className={cn(
      "flex",
      "size-full",
      "items-center",
      "justify-center",
      className,
    )}
  />
);

export default BaseAvatarFallback;
