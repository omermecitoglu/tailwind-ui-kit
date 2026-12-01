import { cn } from "cn";
import { useState } from "react";
import { expect, fn } from "storybook/test";
import BaseToggle from "./BaseToggle";
import BaseToggleGroup from "./BaseToggleGroup";
import type { Meta, StoryObj } from "@storybook/react-vite";

const toggleStyles = cn([
  "bg-white",
  "text-neutral-700",
  "border",
  "border-neutral-400",
  "hover:bg-neutral-100",
  "focus-visible:outline-neutral-500",
  "data-pressed:bg-neutral-700",
  "data-pressed:text-white",
  "data-pressed:border-neutral-700",
  "data-disabled:opacity-50",
]);

// A Bootstrap-like button group: the toggles are joined, only the outer corners are rounded
const itemStyles = (orientation: "horizontal" | "vertical" = "horizontal") => cn(
  toggleStyles,
  "rounded-none",
  "focus-visible:z-10",
  orientation === "horizontal"
    ? "-ml-px first:ml-0 first:rounded-l-md last:rounded-r-md"
    : "-mt-px first:mt-0 first:rounded-t-md last:rounded-b-md",
);

const meta = {
  title: "Button/BaseToggleGroup",
  component: BaseToggleGroup,
  args: {
    "aria-label": "Text alignment",
    "multiple": false,
    "disabled": false,
    "orientation": "horizontal",
    "loopFocus": true,
    "onValueChange": fn(),
  },
  argTypes: {
    orientation: { control: "inline-radio", options: ["horizontal", "vertical"] },
  },
  render: args => (
    <BaseToggleGroup {...args}>
      <BaseToggle value="left" className={itemStyles(args.orientation)}>Left</BaseToggle>
      <BaseToggle value="center" className={itemStyles(args.orientation)}>Center</BaseToggle>
      <BaseToggle value="right" className={itemStyles(args.orientation)}>Right</BaseToggle>
    </BaseToggleGroup>
  ),
} satisfies Meta<typeof BaseToggleGroup>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { defaultValue: ["left"] },
  play: async ({ canvas, userEvent, args }) => {
    const left = canvas.getByRole("button", { name: "Left" });
    const center = canvas.getByRole("button", { name: "Center" });
    await expect(left).toHaveAttribute("data-pressed");
    // Pressing one releases the others
    await userEvent.click(center);
    await expect(center).toHaveAttribute("data-pressed");
    await expect(left).not.toHaveAttribute("data-pressed");
    await expect(args.onValueChange).toHaveBeenLastCalledWith(["center"], expect.any(Event));
    // Arrow keys move focus, and it loops around
    await userEvent.keyboard("{ArrowRight}");
    await expect(canvas.getByRole("button", { name: "Right" })).toHaveFocus();
    await userEvent.keyboard("{ArrowRight}");
    await expect(left).toHaveFocus();
  },
};

export const Multiple: Story = {
  args: { multiple: true, defaultValue: ["left"] },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Right" }));
    await expect(canvas.getByRole("group")).toHaveAttribute("data-multiple");
    await expect(canvas.getByRole("button", { name: "Left" })).toHaveAttribute("data-pressed");
    await expect(canvas.getByRole("button", { name: "Right" })).toHaveAttribute("data-pressed");
    await expect(args.onValueChange).toHaveBeenLastCalledWith(["left", "right"], expect.any(Event));
  },
};

export const Vertical: Story = {
  args: { orientation: "vertical" },
  play: async ({ canvas, userEvent }) => {
    const group = canvas.getByRole("group");
    await expect(group).toHaveAttribute("data-orientation", "vertical");
    await expect(getComputedStyle(group).flexDirection).toBe("column");
    await userEvent.click(canvas.getByRole("button", { name: "Left" }));
    await userEvent.keyboard("{ArrowDown}");
    await expect(canvas.getByRole("button", { name: "Center" })).toHaveFocus();
  },
};

export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ canvas, userEvent, args }) => {
    const left = canvas.getByRole("button", { name: "Left" });
    await expect(canvas.getByRole("group")).toHaveAttribute("data-disabled");
    await expect(left).toHaveAttribute("data-disabled");
    await userEvent.click(left);
    await expect(left).not.toHaveAttribute("data-pressed");
    await expect(args.onValueChange).not.toHaveBeenCalled();
  },
};

export const Controlled: Story = {
  render: function Render(args) {
    const [value, setValue] = useState<string[]>(["center"]);
    return (
      <div className="flex flex-col items-start gap-4">
        <BaseToggleGroup {...args} value={value} onValueChange={setValue}>
          <BaseToggle value="left" className={itemStyles(args.orientation)}>Left</BaseToggle>
          <BaseToggle value="center" className={itemStyles(args.orientation)}>Center</BaseToggle>
          <BaseToggle value="right" className={itemStyles(args.orientation)}>Right</BaseToggle>
        </BaseToggleGroup>
        <span>{`Aligned: ${value.join(", ") || "none"}`}</span>
      </div>
    );
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Right" }));
    await expect(canvas.getByText("Aligned: right")).toBeInTheDocument();
    // Pressing the pressed one releases it
    await userEvent.click(canvas.getByRole("button", { name: "Right" }));
    await expect(canvas.getByText("Aligned: none")).toBeInTheDocument();
  },
};
