export type PaginationOptions = {
  totalItems: number,
  itemsPerPage: number,
  currentPage: number,
  /** Pages shown on each side of the current one (default 2) */
  siblings?: number,
};

type ArrowItem = { type: "previous" | "next", page: number, disabled: boolean };
type PageItem = { type: "page", page: number, current: boolean };
type EllipsisItem = { type: "ellipsis" };

export type PaginationItem = ArrowItem | PageItem | EllipsisItem;

/**
 * Decides which pages to show: previous/next arrows, the first and last pages,
 * `siblings` pages on each side of the current one, and ellipses for gaps.
 * A gap of a single page shows that page instead of an ellipsis.
 *
 * It holds no state, so it also works in server components.
 */
const usePagination = ({
  totalItems,
  itemsPerPage,
  currentPage,
  siblings = 2,
}: PaginationOptions): PaginationItem[] => {
  const totalPages = Math.max(1, Math.ceil(totalItems / itemsPerPage));
  const start = Math.max(1, currentPage - siblings);
  const end = Math.min(totalPages, currentPage + siblings);

  const page = (n: number): PaginationItem => ({ type: "page", page: n, current: n === currentPage });

  const items: PaginationItem[] = [{ type: "previous", page: currentPage - 1, disabled: currentPage <= 1 }];
  if (start > 1) {
    items.push(page(1));
    if (start === 3) items.push(page(2));
    if (start > 3) items.push({ type: "ellipsis" });
  }
  for (let n = start; n <= end; n++) {
    items.push(page(n));
  }
  if (end < totalPages) {
    if (end < totalPages - 2) items.push({ type: "ellipsis" });
    if (end === totalPages - 2) items.push(page(totalPages - 1));
    items.push(page(totalPages));
  }
  items.push({ type: "next", page: currentPage + 1, disabled: currentPage >= totalPages });
  return items;
};

export default usePagination;
