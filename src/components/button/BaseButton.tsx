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

type CommonProps = Omit<ComponentProps<"button">, "children"> & {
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
  icon?: never,
  children?: ReactNode,
};

type IconTextButtonProps = {
  /** Leading icon, replaced by `spinner` while pending. */
  icon: ReactNode,
  children: ReactNode,
};

type IconOnlyButtonProps = {
  /**
   * Leading icon, replaced by `spinner` while pending.
   * Without `children`, the button is square and needs an `aria-label`.
   */
  "icon": ReactNode,
  "children"?: never,
  "aria-label": string,
};

export type BaseButtonProps = CommonProps & (TextButtonProps | IconTextButtonProps | IconOnlyButtonProps);

const BaseButton = ({
  size = "md",
  pending: pendingProp = false,
  spinner,
  icon,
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
  const iconOnly = Boolean(icon) && (children === undefined || children === null || children === false || children === "");
  const showSpinner = pending && Boolean(spinner);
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
      {showSpinner ? spinner : icon}
      {children}
    </Button>
  );
};

export default BaseButton;
