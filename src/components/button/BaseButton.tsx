"use client";
import { Button } from "@base-ui/react/button";
import { type ComponentProps, type ReactNode, use } from "react";
import { useFormStatus } from "react-dom";
import { useRipples } from "../../hooks/useRipples";
import { FormContext } from "../form/FormContext";
import { type ButtonSize, buttonClassName } from "./buttonStyles";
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
  size?: ButtonSize,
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

export type BaseButtonProps = CommonProps & (TextButtonProps | IconOnlyButtonProps);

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
      className={buttonClassName(size, iconOnly, className)}
    >
      {ripples}
      {pending && spinner}
      {!(pending && iconOnly && spinner) && children}
    </Button>
  );
};

export default BaseButton;
