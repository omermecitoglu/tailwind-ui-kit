"use client";
import { Tooltip } from "@base-ui/react/tooltip";
import type { ReactNode } from "react";

type TooltipProviderProps = {
  children?: ReactNode,
  /** The wait before opening a tooltip on hover, in milliseconds. A trigger's own `delay` wins. */
  delay?: number,
  /** The wait before closing a tooltip, in milliseconds. A trigger's own `closeDelay` wins. */
  closeDelay?: number,
  /**
   * When a tooltip closes, the next one opened within this time opens without a delay, in milliseconds.
   * @default 400
   */
  timeout?: number,
};

/**
 * Shares the open delay between the tooltips inside it: once one is shown, the ones next to it open instantly.
 * Usually placed once around the app. Renders no element.
 */
const TooltipProvider = (props: TooltipProviderProps) => <Tooltip.Provider {...props} />;

export default TooltipProvider;
