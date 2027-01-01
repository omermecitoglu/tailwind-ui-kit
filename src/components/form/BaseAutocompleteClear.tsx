"use client";
import { Autocomplete } from "@base-ui/react/autocomplete";
import { cn } from "cn";
import { clickableCursor } from "./cursorStyles";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

export type AutocompleteClearState = {
  open: boolean,
  disabled: boolean,
  /** Whether the input has a value to clear. */
  visible: boolean,
};

type BaseAutocompleteClearProps = ComponentProps<"button"> & {
  render?: RenderProp<"button", AutocompleteClearState>,
  /** Keeps the button in the DOM while the input is empty. */
  keepMounted?: boolean,
  /** Set to `false` when `render` doesn't render a `<button>`. */
  nativeButton?: boolean,
};

/** A button that clears the input. Renders a `<button>`, only while the input has a value. */
const BaseAutocompleteClear = ({ className, ...otherProps }: BaseAutocompleteClearProps) => (
  <Autocomplete.Clear {...otherProps} className={cn(clickableCursor, className)} />
);

export default BaseAutocompleteClear;
