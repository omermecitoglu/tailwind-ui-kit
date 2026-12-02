"use client";
import { Progress } from "@base-ui/react/progress";
import type { ProgressState } from "./BaseProgressRoot";
import type { RenderProp } from "../../utils/render";
import type { ComponentProps } from "react";

type BaseProgressLabelProps = ComponentProps<"span"> & {
  render?: RenderProp<"span", ProgressState>,
};

/** The progress bar's visible name. It labels the progress bar for assistive technology. Renders a `<span>`. */
const BaseProgressLabel = (props: BaseProgressLabelProps) => (
  <Progress.Label {...props} />
);

export default BaseProgressLabel;
