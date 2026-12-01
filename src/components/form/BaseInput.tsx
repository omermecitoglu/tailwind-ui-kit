"use client";
import { cn } from "cn";
import { type ComponentProps } from "react";
import JustInput from "../elements/JustInput";
import { type InputSize, inputBaseClasses, inputSizeClasses } from "./inputSizes";

type BaseInputProps = Omit<ComponentProps<typeof JustInput>, "size"> & {
  size?: InputSize,
};

const BaseInput = ({
  size = "md",
  className,
  ...otherProps
}: BaseInputProps) => (
  <JustInput
    {...otherProps}
    className={cn(inputSizeClasses(size), inputBaseClasses, className)}
  />
);

export default BaseInput;
