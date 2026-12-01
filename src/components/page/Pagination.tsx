"use client";
import { cn } from "cn";
import { type ComponentProps, type ReactElement, type ReactNode } from "react";
import JustButton from "../elements/JustButton";
import JustSpan from "../elements/JustSpan";
import usePagination, { type PaginationItem, type PaginationOptions } from "./usePagination";

export type PaginationLinkProps = {
  "children": ReactNode,
  "aria-label"?: string,
  "aria-current"?: "page",
};

type PaginationProps = Omit<ComponentProps<"nav">, "children"> & PaginationOptions & {
  /** Builds the link to a page. Spread `props` onto it. It can also be a `<button onClick>` */
  renderLink: (page: number, props: PaginationLinkProps) => ReactElement,
  /** Renders a disabled arrow (a disabled `<button>`) */
  renderButton?: ComponentProps<typeof JustButton>["render"],
  /** Renders an ellipsis (a `<span>`) */
  renderEllipsis?: ComponentProps<typeof JustSpan>["render"],
  /** The previous arrow's accessible name. */
  previousLabel?: string,
  /** The next arrow's accessible name. */
  nextLabel?: string,
  /** The previous arrow's content, e.g. an icon. Default `«` */
  previousContent?: ReactNode,
  /** The next arrow's content, e.g. an icon. Default `»` */
  nextContent?: ReactNode,
};

const PaginationItemView = ({
  item,
  renderLink,
  renderButton,
  renderEllipsis,
  previousLabel,
  nextLabel,
  previousContent,
  nextContent,
}: Pick<PaginationProps, "renderLink" | "renderButton" | "renderEllipsis"> & {
  item: PaginationItem,
  previousLabel: string,
  nextLabel: string,
  previousContent: ReactNode,
  nextContent: ReactNode,
}) => {
  switch (item.type) {
    case "ellipsis":
      return <JustSpan render={renderEllipsis} aria-hidden>&hellip;</JustSpan>;
    case "page":
      return renderLink(item.page, {
        "children": item.page,
        "aria-current": item.current ? "page" : undefined,
      });
    case "previous":
    case "next": {
      const label = item.type === "previous" ? previousLabel : nextLabel;
      const children = item.type === "previous" ? previousContent : nextContent;
      if (item.disabled) {
        return <JustButton render={renderButton} type="button" aria-label={label} disabled>{children}</JustButton>;
      }
      return renderLink(item.page, { children, "aria-label": label });
    }
  }
};

const itemKey = (item: PaginationItem, index: number) => {
  switch (item.type) {
    case "page":
      return `page-${item.page}`;
    case "ellipsis":
      return `ellipsis-${index}`;
    default:
      return item.type;
  }
};

const Pagination = ({
  totalItems,
  itemsPerPage,
  currentPage,
  siblings,
  renderLink,
  renderButton,
  renderEllipsis,
  previousLabel = "Previous page",
  nextLabel = "Next page",
  previousContent = "«",
  nextContent = "»",
  className,
  ...otherProps
}: PaginationProps) => {
  const items = usePagination({ totalItems, itemsPerPage, currentPage, siblings });
  return (
    <nav aria-label="Pagination" {...otherProps} className={cn("flex gap-3", className)}>
      {items.map((item, index) => (
        <PaginationItemView
          key={itemKey(item, index)}
          item={item}
          renderLink={renderLink}
          renderButton={renderButton}
          renderEllipsis={renderEllipsis}
          previousLabel={previousLabel}
          nextLabel={nextLabel}
          previousContent={previousContent}
          nextContent={nextContent}
        />
      ))}
    </nav>
  );
};

export default Pagination;
