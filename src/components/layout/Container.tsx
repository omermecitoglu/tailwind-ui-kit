"use client";
import { cn } from "cn";
import { type ComponentProps } from "react";

type ContainerProps = ComponentProps<"div">;

const Container = ({
  className,
  ...props
}: ContainerProps) => (
  <div className={cn("container mx-auto px-3", className)} {...props} />
);

export default Container;
