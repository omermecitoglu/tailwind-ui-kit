"use client";
import { type RenderProp, useRender } from "../../utils/render";
import type { ComponentProps } from "react";

type JustInputProps = ComponentProps<"input"> & {
  render?: RenderProp<"input">,
};

const JustInput = ({
  render,
  ...props
}: JustInputProps) => {
  return useRender({
    defaultTagName: "input",
    render,
    props,
  });
};

export default JustInput;
