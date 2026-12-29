"use client";
import { Toolbar } from "@base-ui/react/toolbar";
import BaseButton from "../button/BaseButton";
import type { ComponentProps } from "react";

type BaseToolbarButtonProps = ComponentProps<typeof BaseButton>;

/**
 * A `BaseButton` that the toolbar's arrow keys move to. Takes every `BaseButton` prop.
 * Disabled buttons stay focusable by default, so keyboard users can find them. Renders a `<button>`.
 */
const BaseToolbarButton = ({
  disabled = false,
  focusableWhenDisabled = true,
  nativeButton,
  ...buttonProps
}: BaseToolbarButtonProps) => (
  <Toolbar.Button
    disabled={disabled}
    focusableWhenDisabled={focusableWhenDisabled}
    nativeButton={nativeButton}
    render={({ children: _children, ...props }) => (
      <BaseButton
        {...props}
        {...buttonProps}
        disabled={disabled}
        focusableWhenDisabled={focusableWhenDisabled}
        nativeButton={nativeButton}
      />
    )}
  />
);

export default BaseToolbarButton;
