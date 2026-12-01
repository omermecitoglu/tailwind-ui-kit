"use client";
import { type ComponentProps } from "react";

export type TableCellOverflow = "wrap" | "truncate";

type TableCellProps = ComponentProps<"td"> & {
  /**
   * How content wider than the column is handled.
   * - `"wrap"` (default): a normal `<td>`, content wraps.
   * - `"truncate"`: one line, cut with an ellipsis instead of widening the column.
   */
  overflow?: TableCellOverflow,
};

/** A `<td>` that takes all `<td>` props. Exposes `data-overflow`. */
const TableCell = ({
  overflow = "wrap",
  children,
  ...props
}: TableCellProps) => (
  <td data-overflow={overflow} {...props}>
    {overflow === "truncate" ? (
      <div className="table w-full table-fixed">
        <span className="table-cell truncate">
          {children}
        </span>
      </div>
    ) : children}
  </td>
);

export default TableCell;
