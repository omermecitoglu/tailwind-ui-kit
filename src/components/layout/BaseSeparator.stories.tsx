import { expect } from "storybook/test";
import BaseSeparator from "./BaseSeparator";
import type { Meta, StoryObj } from "@storybook/react-vite";

// A neutral, Bootstrap-like look, the way an app themes the separator in its own wrapper
const separatorStyles = "bg-neutral-300";

const meta = {
  title: "Layout/BaseSeparator",
  component: BaseSeparator,
  args: {
    className: separatorStyles,
  },
} satisfies Meta<typeof BaseSeparator>;

export default meta;

type Story = StoryObj<typeof meta>;

// A horizontal 1px line between blocks, announced as a separator
export const Horizontal: Story = {
  render: args => (
    <div className="flex w-72 flex-col gap-3 text-sm text-neutral-800">
      <p>Signed in as jane@example.com</p>
      <BaseSeparator {...args} />
      <p>Settings</p>
    </div>
  ),
  play: async ({ canvas }) => {
    const separator = canvas.getByRole("separator");
    await expect(separator).toHaveAttribute("aria-orientation", "horizontal");
    await expect(separator).toHaveAttribute("data-orientation", "horizontal");
    await expect(separator.getBoundingClientRect().height).toBe(1);
    await expect(separator.getBoundingClientRect().width).toBe(288);
  },
};

// A vertical line stretches to the height of its flex row
export const Vertical: Story = {
  args: { orientation: "vertical" },
  render: args => (
    <nav className="flex h-6 items-center gap-3 text-sm text-blue-600">
      <span>Home</span>
      <BaseSeparator {...args} />
      <span>Pricing</span>
      <BaseSeparator {...args} />
      <span>Blog</span>
    </nav>
  ),
  play: async ({ canvas }) => {
    const separators = canvas.getAllByRole("separator");
    await expect(separators).toHaveLength(2);
    for (const separator of separators) {
      await expect(separator).toHaveAttribute("aria-orientation", "vertical");
      await expect(separator).toHaveAttribute("data-orientation", "vertical");
      await expect(separator.getBoundingClientRect().width).toBe(1);
      await expect(separator.getBoundingClientRect().height).toBe(24);
    }
  },
};

// `className` overrides the size, and `render` swaps the element
export const Custom: Story = {
  render: args => (
    <div className="w-72">
      <BaseSeparator {...args} className="h-0.5 border-0 bg-blue-600" render={<hr />} />
    </div>
  ),
  play: async ({ canvas }) => {
    const separator = canvas.getByRole("separator");
    await expect(separator.tagName).toBe("HR");
    await expect(separator.getBoundingClientRect().height).toBe(2);
  },
};
