"use client";
import { Toggle } from "@base-ui/react/toggle";
import { type ComponentProps } from "react";
import { useRipples } from "../../hooks/useRipples";
import { type ButtonSize, buttonClassName } from "./buttonStyles";
import type { RenderProp } from "../../utils/render";

export type ToggleState = {
  pressed: boolean,
  disabled: boolean,
};

type CommonProps = Omit<ComponentProps<"button">, "value" | "defaultValue" | "onChange" | "type" | "form"> & {
  render?: RenderProp<"button", ToggleState>,
  /**
   * Set to `false` when `render` doesn't render a `<button>`,
   * so the toggle gets the attributes and keyboard handling a non-button element needs.
   */
  nativeButton?: boolean,
  size?: ButtonSize,
  /** Whether the toggle is pressed, when controlled. */
  pressed?: boolean,
  /** Whether the toggle is pressed at first. */
  defaultPressed?: boolean,
  /** Called with the new state and the DOM event that changed it. */
  onPressedChange?: (pressed: boolean, event: Event) => void,
  /** Identifies the toggle inside a `BaseToggleGroup`. */
  value?: string,
};

type TextToggleProps = {
  iconOnly?: false,
};

type IconOnlyToggleProps = {
  /** A square toggle whose only content is an icon. It needs an `aria-label`. */
  "iconOnly": true,
  "aria-label": string,
};

type BaseToggleProps = CommonProps & (TextToggleProps | IconOnlyToggleProps);

const BaseToggle = ({
  size = "md",
  iconOnly = false,
  onPressedChange,
  onClick,
  className,
  children,
  ...otherProps
}: BaseToggleProps) => {
  const [triggerRippleEffect, ripples] = useRipples();

  const handleClick: typeof onClick = e => {
    onClick?.(e);
    if (!e.defaultPrevented) {
      triggerRippleEffect(e);
    }
  };

  return (
    <Toggle<string>
      {...otherProps}
      onPressedChange={onPressedChange && ((pressed, details) => onPressedChange(pressed, details.event))}
      onClick={handleClick}
      data-icon-only={iconOnly ? "" : undefined}
      className={buttonClassName(size, iconOnly, className)}
    >
      {ripples}
      {children}
    </Toggle>
  );
};

export default BaseToggle;
