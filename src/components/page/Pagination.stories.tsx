import { useState } from "react";
import { expect } from "storybook/test";
import Pagination from "./Pagination";
import type { Meta, StoryObj } from "@storybook/react-vite";

const itemStyles = "flex h-9 min-w-9 items-center justify-center rounded border border-neutral-300 px-2";

const meta = {
  title: "Page/Pagination",
  component: Pagination,
  args: {
    totalItems: 200,
    itemsPerPage: 10,
    currentPage: 10,
    renderLink: (page, { children, ...props }) => (
      <a {...props} href={`?q=shoes&page=${page}`} className={`${itemStyles} aria-[current=page]:font-bold`}>
        {children}
      </a>
    ),
    renderButton: <button className={`${itemStyles} disabled:opacity-50`} />,
    renderEllipsis: <span className={itemStyles} />,
  },
} satisfies Meta<typeof Pagination>;

export default meta;

type Story = StoryObj<typeof meta>;

type Canvas = Parameters<NonNullable<Story["play"]>>[0]["canvas"];

// Every item as its text: "5" is a link, "(5)" is the current page's link, "[5]" is not a link
const getItems = (canvas: Canvas) => {
  const nav = canvas.getByRole("navigation");
  return [...nav.children].map(item => {
    if (item.tagName !== "A") return `[${item.textContent}]`;
    return item.getAttribute("aria-current") === "page" ? `(${item.textContent})` : item.textContent;
  });
};

export const Middle: Story = {
  play: async ({ canvas }) => {
    await expect(getItems(canvas)).toEqual(["«", "1", "[…]", "8", "9", "(10)", "11", "12", "[…]", "20", "»"]);
  },
};

export const FirstPage: Story = {
  args: { currentPage: 1 },
  play: async ({ canvas }) => {
    await expect(getItems(canvas)).toEqual(["[«]", "(1)", "2", "3", "[…]", "20", "»"]);
  },
};

export const LastPage: Story = {
  args: { currentPage: 20 },
  play: async ({ canvas }) => {
    await expect(getItems(canvas)).toEqual(["«", "1", "[…]", "18", "19", "(20)", "[»]"]);
  },
};

export const NearTheStart: Story = {
  args: { currentPage: 5 },
  play: async ({ canvas }) => {
    // Page 2 is shown instead of an ellipsis that would hide just one page
    await expect(getItems(canvas)).toEqual(["«", "1", "2", "3", "4", "(5)", "6", "7", "[…]", "20", "»"]);
  },
};

export const NearTheEnd: Story = {
  args: { currentPage: 16 },
  play: async ({ canvas }) => {
    await expect(getItems(canvas)).toEqual(["«", "1", "[…]", "14", "15", "(16)", "17", "18", "19", "20", "»"]);
  },
};

export const SinglePage: Story = {
  args: { totalItems: 5, currentPage: 1 },
  play: async ({ canvas }) => {
    await expect(getItems(canvas)).toEqual(["[«]", "(1)", "[»]"]);
  },
};

export const NoItems: Story = {
  args: { totalItems: 0, currentPage: 1 },
  play: async ({ canvas }) => {
    await expect(getItems(canvas)).toEqual(["[«]", "(1)", "[»]"]);
  },
};

export const Compact: Story = {
  args: { totalItems: 1000, currentPage: 50, siblings: 0 },
  play: async ({ canvas }) => {
    await expect(getItems(canvas)).toEqual(["«", "1", "[…]", "(50)", "[…]", "100", "»"]);
  },
};

export const Links: Story = {
  play: async ({ canvas }) => {
    // The app builds every link from the page number
    await expect(canvas.getByText("1")).toHaveAttribute("href", "?q=shoes&page=1");
    await expect(canvas.getByText("11")).toHaveAttribute("href", "?q=shoes&page=11");
    await expect(canvas.getByText("«")).toHaveAttribute("href", "?q=shoes&page=9");
    await expect(canvas.getByText("»")).toHaveAttribute("href", "?q=shoes&page=11");
  },
};

export const Accessibility: Story = {
  args: { currentPage: 1 },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("navigation", { name: "Pagination" })).toBeInTheDocument();
    await expect(canvas.getByRole("link", { current: "page" })).toHaveTextContent("1");
    await expect(canvas.getByRole("button", { name: "Previous page" })).toBeDisabled();
    await expect(canvas.getByRole("link", { name: "Next page" })).toHaveAttribute("href", "?q=shoes&page=2");
    await expect(canvas.getByText("…")).toHaveAttribute("aria-hidden", "true");
  },
};

export const TranslatedLabels: Story = {
  args: { "aria-label": "Sayfalar", "previousLabel": "Önceki sayfa", "nextLabel": "Sonraki sayfa" },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("navigation", { name: "Sayfalar" })).toBeInTheDocument();
    await expect(canvas.getByRole("link", { name: "Önceki sayfa" })).toBeInTheDocument();
    await expect(canvas.getByRole("link", { name: "Sonraki sayfa" })).toBeInTheDocument();
  },
};

// Pagination without URLs: `renderLink` renders buttons that change state
export const WithButtons: Story = {
  render: args => {
    const [page, setPage] = useState(args.currentPage);
    return (
      <Pagination
        {...args}
        currentPage={page}
        renderLink={(target, props) => (
          <button {...props} type="button" className={`${itemStyles} aria-[current=page]:font-bold`} onClick={() => setPage(target)} />
        )}
      />
    );
  },
  play: async ({ canvas, userEvent }) => {
    const next = canvas.getByRole("button", { name: "Next page" });
    await userEvent.click(next);
    await expect(canvas.getByRole("button", { current: "page" })).toHaveTextContent("11");
    // Items keep their elements across renders, so focus stays on the arrow
    await expect(canvas.getByRole("button", { name: "Next page" })).toBe(next);
    await expect(next).toHaveFocus();
  },
};

// The arrows' content can be replaced, e.g. with icons or words (#15)
export const ArrowContent: Story = {
  args: {
    currentPage: 1,
    previousContent: <svg data-testid="previous-icon" />,
    nextContent: "Next",
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("button", { name: "Previous page" })).toContainElement(canvas.getByTestId("previous-icon"));
    await expect(canvas.getByRole("link", { name: "Next page" })).toHaveTextContent("Next");
  },
};

// The wrapper's classes win over its defaults (#15)
export const WrapperClassName: Story = {
  args: { className: "gap-1 justify-center" },
  play: async ({ canvas }) => {
    const nav = canvas.getByRole("navigation");
    await expect(nav).toHaveClass("flex", "gap-1", "justify-center");
    await expect(nav).not.toHaveClass("gap-3");
  },
};
