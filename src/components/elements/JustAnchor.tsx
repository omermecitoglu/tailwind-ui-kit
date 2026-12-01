"use client";
import { type RenderProp, useRender } from "../../utils/render";
import type { ComponentProps } from "react";

type JustAnchorProps = ComponentProps<"a"> & {
  render?: RenderProp<"a">,
};

const JustAnchor = ({
  render,
  ...props
}: JustAnchorProps) => {
  return useRender({
    defaultTagName: "a",
    render,
    props,
  });
};

export default JustAnchor;
