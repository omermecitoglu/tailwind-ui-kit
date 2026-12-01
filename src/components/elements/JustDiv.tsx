"use client";
import { type RenderProp, useRender } from "../../utils/render";
import type { ComponentProps } from "react";

type JustDivProps = ComponentProps<"div"> & {
  render?: RenderProp<"div">,
};

const JustDiv = ({
  render,
  ...props
}: JustDivProps) => {
  return useRender({
    defaultTagName: "div",
    render,
    props,
  });
};

export default JustDiv;
