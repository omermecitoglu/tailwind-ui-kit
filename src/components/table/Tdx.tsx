"use client";
import { type ComponentProps } from "react";

type TdxProps = ComponentProps<"td">;

const Tdx = ({
  children,
  ...props
}: TdxProps) => (
  <td {...props}>
    <div className="table w-full table-fixed">
      <span className="table-cell truncate">
        {children}
      </span>
    </div>
  </td>
);

export default Tdx;
