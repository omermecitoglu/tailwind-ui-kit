"use client";
import { type RenderProp, useRender } from "../../utils/render";
import type { ComponentProps } from "react";

type JustSpanProps = ComponentProps<"span"> & {
  render?: RenderProp<"span">,
};

const JustSpan = ({
  render,
  ...props
}: JustSpanProps) => {
  return useRender({
    defaultTagName: "span",
    render,
    props,
  });
};

export default JustSpan;
