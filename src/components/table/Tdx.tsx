"use client";
import TableCell from "./TableCell";
import type { ComponentProps } from "react";

/**
 * @deprecated Use `<TableCell overflow="truncate">` instead.
 */
const Tdx = (props: ComponentProps<"td">) => <TableCell overflow="truncate" {...props} />;

export default Tdx;
