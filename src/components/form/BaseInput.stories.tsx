import { expect } from "storybook/test";
import BaseInput from "./BaseInput";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  component: BaseInput,
  args: {
    "aria-label": "Product",
    "className": "w-64 border border-neutral-300 focus:outline-blue-500",
  },
} satisfies Meta<typeof BaseInput>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: "Product" });
    await userEvent.type(input, "Apple");
    await expect(input).toHaveValue("Apple");
  },
};

export const Disabled: Story = {
  args: { disabled: true, defaultValue: "Apple" },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("textbox", { name: "Product" })).toBeDisabled();
  },
};

// The browser's own clear button gets a pointer cursor (#185). Scripts can't read its style, so check it by hand.
export const Search: Story = {
  args: { type: "search", defaultValue: "Apple" },
};
