"use client";
import { Combobox } from "@base-ui/react/combobox";
import { cn } from "cn";
import { type ComponentProps, type ReactNode, use } from "react";
import { ComboboxCreateContext } from "./comboboxCreate";
import { type ComboboxItemState, comboboxItemClassName } from "./comboboxTypes";
import type { RenderProp } from "../../utils/render";

type BaseComboboxCreateItemProps = Omit<ComponentProps<"div">, "id" | "children"> & {
  render?: RenderProp<"div", ComboboxItemState>,
  /** Shown as is, or a function of the typed text, e.g. ``query => `Create "${query}"` ``. Defaults to the text. */
  children?: ReactNode | ((query: string) => ReactNode),
};

/**
 * The option that calls `BaseCombobox`'s `onCreate`. Give it to `List`'s `createItem`, which shows it while
 * the typed text matches no item exactly. Renders a `<div>`, like `Item`, with `data-highlighted`.
 */
const BaseComboboxCreateItem = ({ className, children, ...otherProps }: BaseComboboxCreateItemProps) => {
  const option = use(ComboboxCreateContext);
  if (!option) return null;
  return (
    <Combobox.Item {...otherProps} value={option} className={cn(comboboxItemClassName, className)}>
      {typeof children === "function" ? children(option.label) : (children ?? option.label)}
    </Combobox.Item>
  );
};

export default BaseComboboxCreateItem;
