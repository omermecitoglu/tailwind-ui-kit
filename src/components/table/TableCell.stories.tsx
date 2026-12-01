import { expect } from "storybook/test";
import TableCell from "./TableCell";
import type { Meta, StoryObj } from "@storybook/react-vite";

const longText = "A very long description that does not fit into the column and would normally wrap onto several lines.";

const meta = {
  title: "Table/TableCell",
  component: TableCell,
  render: args => (
    <table className="w-80 border">
      <tbody>
        <tr>
          <TableCell {...args} />
        </tr>
      </tbody>
    </table>
  ),
  args: {
    children: longText,
  },
} satisfies Meta<typeof TableCell>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Wrap: Story = {
  play: async ({ canvas }) => {
    const cell = canvas.getByRole("cell");
    await expect(cell).toHaveAttribute("data-overflow", "wrap");
    await expect(cell.querySelector(".truncate")).toBeNull();
  },
};

export const Truncate: Story = {
  args: {
    overflow: "truncate",
  },
  play: async ({ canvas }) => {
    const cell = canvas.getByRole("cell");
    await expect(cell).toHaveAttribute("data-overflow", "truncate");
    await expect(cell.querySelector(".truncate")).toHaveTextContent(longText);
  },
};

export const ForwardsTdProps: Story = {
  args: {
    colSpan: 2,
    title: "Full text",
  },
  play: async ({ canvas }) => {
    const cell = canvas.getByRole("cell");
    await expect(cell).toHaveAttribute("colspan", "2");
    await expect(cell).toHaveAttribute("title", "Full text");
  },
};
