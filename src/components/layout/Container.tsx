"use client";
import { cn } from "cn";
import { type ComponentProps, type ReactNode } from "react";

type ContainerProps = ComponentProps<"div"> & {
  className?: string,
  children: ReactNode,
};

const Container = ({
  className,
  children,
}: ContainerProps) => (
  <div className={cn("container mx-auto px-3", className)}>
    {children}
  </div>
);

export default Container;
