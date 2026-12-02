"use client";
import { Progress } from "@base-ui/react/progress";
import type { ProgressState } from "./BaseProgressRoot";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps, ReactNode } from "react";

type BaseProgressValueProps = Omit<ComponentProps<"span">, "children"> & {
  render?: RenderProp<"span", ProgressState>,
  /**
   * Shows something else than the formatted value, e.g. `(formatted, value) => `${value} files``.
   * Both arguments are `null` while indeterminate.
   */
  children?: (formattedValue: string | null, value: number | null) => ReactNode,
};

/**
 * The value as text, formatted with the progress bar's `format` and `locale` (a percentage by default).
 * Empty while indeterminate. Hidden from assistive technology, which reads the progress bar's own value.
 * Renders a `<span>`.
 */
const BaseProgressValue = (props: BaseProgressValueProps) => (
  <Progress.Value {...props} />
);

export default BaseProgressValue;
