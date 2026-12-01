"use client";
import { Menu } from "@base-ui/react/menu";
import { cn } from "cn";
import { itemClasses } from "./itemClasses";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps, ReactNode } from "react";

export type MenuRadioItemState = {
  checked: boolean,
  disabled: boolean,
  /** Whether the item is highlighted with the keyboard or the pointer. */
  highlighted: boolean,
};

type BaseMenuRadioItemProps = ComponentProps<"div"> & {
  render?: RenderProp<"div", MenuRadioItemState>,
  /** The value the `RadioGroup` gets when this item is selected. */
  value: unknown,
  /** Shown while selected, e.g. a dot. The indicator is rendered when this or `renderIndicator` is given. */
  icon?: ReactNode,
  /** Style or replace the indicator (a `<span>` before the children). */
  renderIndicator?: RenderProp<"span", MenuRadioItemState>,
  /** Keeps the indicator in the DOM while unselected, e.g. to keep its space or animate it out. */
  keepIndicatorMounted?: boolean,
  /** The text used for typeahead and filtering. Defaults to the item's text. */
  label?: string,
  /** Closes the menu when the item is clicked. @default false */
  closeOnClick?: boolean,
  disabled?: boolean,
  /** Set to `true` when `render` renders a `<button>`. */
  nativeButton?: boolean,
};

/**
 * An option of a `RadioGroup`. Renders a `<div>` with `role="menuitemradio"`,
 * `data-checked` / `data-unchecked`, `data-highlighted` and `data-disabled`.
 */
const BaseMenuRadioItem = ({
  icon,
  renderIndicator,
  keepIndicatorMounted,
  className,
  children,
  ...otherProps
}: BaseMenuRadioItemProps) => (
  <Menu.RadioItem {...otherProps} className={cn(itemClasses, className)}>
    {(typeof icon !== "undefined" || renderIndicator) && (
      <Menu.RadioItemIndicator render={renderIndicator} keepMounted={keepIndicatorMounted}>
        {icon}
      </Menu.RadioItemIndicator>
    )}
    {children}
  </Menu.RadioItem>
);

export default BaseMenuRadioItem;
