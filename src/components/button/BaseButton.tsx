"use client";
import { Button } from "@base-ui/react/button";
import { cn } from "cn";
import { type ComponentProps, type ReactNode, use } from "react";
import { useFormStatus } from "react-dom";
import { useRipples } from "../../hooks/useRipples";
import { FormContext } from "../form/FormContext";
import type { RenderProp } from "../../utils/render";

export type ButtonState = {
  disabled: boolean,
};

type CommonProps = ComponentProps<"button"> & {
  render?: RenderProp<"button", ButtonState>,
  /**
   * Set to `false` when `render` doesn't render a `<button>` (e.g. a link),
   * so the button gets the attributes and keyboard handling a non-button element needs.
   */
  nativeButton?: boolean,
  /** Keeps a disabled button focusable, so it stays in the tab order. */
  focusableWhenDisabled?: boolean,
  size?: "lg" | "md" | "sm" | "xs",
  /**
   * Shows the spinner, blocks clicks and keeps the button focusable.
   * A submit button is also pending while its form is submitting.
   */
  pending?: boolean,
  /**
   * Shown while pending. Nothing is shown when it's missing; `data-pending` still marks the state.
   */
  spinner?: ReactNode,
};

type TextButtonProps = {
  iconOnly?: false,
};

type IconOnlyButtonProps = {
  /**
   * A square button whose only content is an icon. It needs an `aria-label`,
   * and the spinner replaces the icon while pending.
   */
  "iconOnly": true,
  "aria-label": string,
};

type BaseButtonProps = CommonProps & (TextButtonProps | IconOnlyButtonProps);

const BaseButton = ({
  size = "md",
  pending: pendingProp = false,
  spinner,
  iconOnly = false,
  type,
  disabled = false,
  focusableWhenDisabled = false,
  onClick,
  className,
  children,
  ...otherProps
}: BaseButtonProps) => {
  // `useFormStatus` covers native form actions, `FormContext` covers BaseForm (which doesn't use one)
  const { pending: nativeFormPending } = useFormStatus();
  const { pending: baseFormPending } = use(FormContext);
  const pending = pendingProp || (type === "submit" && (nativeFormPending || baseFormPending));
  const [triggerRippleEffect, ripples] = useRipples();

  const handleClick: typeof onClick = e => {
    onClick?.(e);
    if (!e.defaultPrevented) {
      triggerRippleEffect(e);
    }
  };

  return (
    <Button
      {...otherProps}
      type={type}
      // Pending blocks clicks like `disabled`, but keeps focus where it is
      disabled={pending || disabled}
      focusableWhenDisabled={pending || focusableWhenDisabled}
      onClick={handleClick}
      aria-busy={pending || undefined}
      data-pending={pending ? "" : undefined}
      data-icon-only={iconOnly ? "" : undefined}
      className={cn({
        // Size
        "h-12 text-base leading-7 gap-3": size === "lg",
        "h-10 text-sm leading-6 gap-3": size === "md",
        "h-9 text-sm leading-5 gap-2": size === "sm",
        "h-8 text-xs leading-4 gap-2": size === "xs",
        // Side padding, or a square for icon-only buttons
        "px-5": size === "lg" && !iconOnly,
        "px-4": size === "md" && !iconOnly,
        "px-3": size === "sm" && !iconOnly,
        "px-2.5": size === "xs" && !iconOnly,
        "aspect-square px-0": iconOnly,
      }, [
        // Base
        "relative",
        "flex items-center justify-center",
        "rounded-md",
        "font-medium",
        "select-none",
        "outline-0",
        "transition-colors",

        // Focus
        "focus-visible:outline-2",
        "focus-visible:outline-offset-2",

        // Cursor
        "cursor-pointer",
        "data-disabled:cursor-default",
      ], className)}
    >
      {ripples}
      {pending && spinner}
      {!(pending && iconOnly && spinner) && children}
    </Button>
  );
};

export default BaseButton;
