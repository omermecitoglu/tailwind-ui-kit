"use client";
import { type RenderProp, useRender } from "../../utils/render";
import type { ComponentProps } from "react";

type JustButtonProps = ComponentProps<"button"> & {
  render?: RenderProp<"button">,
};

const JustButton = ({
  render,
  ...props
}: JustButtonProps) => {
  return useRender({
    defaultTagName: "button",
    render,
    props,
  });
};

export default JustButton;
