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
    queryParams: { q: "shoes" },
    renderLink: ({ children, ...props }) => <a {...props} className={itemStyles}>{children}</a>,
    renderButton: props => <button {...props} type="button" className={`${itemStyles} disabled:opacity-50`} />,
  },
} satisfies Meta<typeof Pagination>;

export default meta;

type Story = StoryObj<typeof meta>;

type Canvas = Parameters<NonNullable<Story["play"]>>[0]["canvas"];

// Every item as its text, with links marked by their page: "5" is a link, "[5]" is a disabled button
const getItems = (canvas: Canvas) => {
  const container = canvas.getByText("«").parentElement as HTMLElement;
  return [...container.children].map(item => (item.tagName === "A" ? item.textContent : `[${item.textContent}]`));
};

export const Middle: Story = {
  play: async ({ canvas }) => {
    await expect(getItems(canvas)).toEqual(["«", "1", "[…]", "8", "9", "[10]", "11", "12", "[…]", "20", "»"]);
  },
};

export const FirstPage: Story = {
  args: { currentPage: 1 },
  play: async ({ canvas }) => {
    await expect(getItems(canvas)).toEqual(["[«]", "[1]", "2", "3", "[…]", "20", "»"]);
  },
};

export const LastPage: Story = {
  args: { currentPage: 20 },
  play: async ({ canvas }) => {
    await expect(getItems(canvas)).toEqual(["«", "1", "[…]", "18", "19", "[20]", "[»]"]);
  },
};

export const NearTheStart: Story = {
  args: { currentPage: 5 },
  play: async ({ canvas }) => {
    // Page 2 is shown instead of an ellipsis that would hide just one page
    await expect(getItems(canvas)).toEqual(["«", "1", "2", "3", "4", "[5]", "6", "7", "[…]", "20", "»"]);
  },
};

export const NearTheEnd: Story = {
  args: { currentPage: 16 },
  play: async ({ canvas }) => {
    await expect(getItems(canvas)).toEqual(["«", "1", "[…]", "14", "15", "[16]", "17", "18", "19", "20", "»"]);
  },
};

export const SinglePage: Story = {
  args: { totalItems: 5, currentPage: 1 },
  play: async ({ canvas }) => {
    await expect(getItems(canvas)).toEqual(["[«]", "[1]", "[»]"]);
  },
};

export const Links: Story = {
  play: async ({ canvas }) => {
    // Query params are kept, and page 1 has no page param
    await expect(canvas.getByText("1")).toHaveAttribute("href", "?q=shoes");
    await expect(canvas.getByText("11")).toHaveAttribute("href", "?q=shoes&page=11");
    await expect(canvas.getByText("«")).toHaveAttribute("href", "?q=shoes&page=9");
    await expect(canvas.getByText("»")).toHaveAttribute("href", "?q=shoes&page=11");
  },
};
