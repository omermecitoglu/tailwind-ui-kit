import { cn } from "cn";
import { useState } from "react";
import { expect, fn, waitFor } from "storybook/test";
import BaseToggle from "./BaseToggle";
import type { Meta, StoryObj } from "@storybook/react-vite";

// Apps pass their own icons, e.g. from their icon library
const Star = () => (
  <svg viewBox="0 0 24 24" className="size-5 fill-current" aria-hidden>
    <path d="M12 17.3 18.2 21l-1.6-7L22 9.2l-7.2-.6L12 2 9.2 8.6 2 9.2 7.5 14l-1.7 7z" />
  </svg>
);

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

const sizes = ["lg", "md", "sm", "xs"] as const;

const meta = {
  title: "Button/BaseToggle",
  component: BaseToggle,
  args: {
    children: "Bold",
    className: toggleStyles,
    size: "md",
    disabled: false,
    onPressedChange: fn(),
  },
  argTypes: {
    size: { control: "inline-radio", options: sizes },
  },
} satisfies Meta<typeof BaseToggle>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas, userEvent, args }) => {
    const toggle = canvas.getByRole("button", { name: "Bold" });
    await expect(toggle).toHaveAttribute("aria-pressed", "false");
    await expect(toggle).not.toHaveAttribute("data-pressed");
    await userEvent.click(toggle);
    await expect(toggle).toHaveAttribute("aria-pressed", "true");
    await expect(toggle).toHaveAttribute("data-pressed");
    await expect(args.onPressedChange).toHaveBeenLastCalledWith(true, expect.any(Event));
    // It ripples like BaseButton
    await expect(toggle.querySelector("span")).toBeInTheDocument();
    await waitFor(() => expect(toggle.querySelectorAll("span")).toHaveLength(0), { timeout: 2000 });
    // Space toggles it back
    await userEvent.keyboard(" ");
    await expect(toggle).toHaveAttribute("aria-pressed", "false");
    await expect(args.onPressedChange).toHaveBeenLastCalledWith(false, expect.any(Event));
  },
};

export const DefaultPressed: Story = {
  args: { defaultPressed: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("button", { name: "Bold" })).toHaveAttribute("data-pressed");
  },
};

export const Controlled: Story = {
  render: function Render(args) {
    const [pressed, setPressed] = useState(false);
    return (
      <div className="flex items-center gap-4">
        <BaseToggle {...args} pressed={pressed} onPressedChange={setPressed} />
        <span>{pressed ? "On" : "Off"}</span>
      </div>
    );
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Bold" }));
    await expect(canvas.getByText("On")).toBeInTheDocument();
    await userEvent.click(canvas.getByRole("button", { name: "Bold" }));
    await expect(canvas.getByText("Off")).toBeInTheDocument();
  },
};

export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ canvas, userEvent, args }) => {
    const toggle = canvas.getByRole("button", { name: "Bold" });
    await expect(toggle).toHaveAttribute("data-disabled");
    await userEvent.click(toggle);
    await expect(toggle).toHaveAttribute("aria-pressed", "false");
    await expect(args.onPressedChange).not.toHaveBeenCalled();
  },
};

export const IconOnly: Story = {
  args: { "iconOnly": true, "aria-label": "Favorite", "children": <Star /> },
  play: async ({ canvas }) => {
    const toggle = canvas.getByRole("button", { name: "Favorite" });
    await expect(toggle).toHaveAttribute("data-icon-only");
    const { width, height } = toggle.getBoundingClientRect();
    await expect(width).toBe(height);
  },
};

export const AllSizes: Story = {
  render: args => (
    <div className="flex flex-col gap-4">
      {sizes.map(size => (
        <div key={size} className="flex gap-4">
          <BaseToggle {...args} size={size}>{size.toUpperCase()}</BaseToggle>
          <BaseToggle {...args} size={size} defaultPressed>Pressed</BaseToggle>
          <BaseToggle {...args} size={size} disabled>Disabled</BaseToggle>
          <BaseToggle {...args} size={size} iconOnly aria-label="Favorite">
            <Star />
          </BaseToggle>
          <BaseToggle {...args} size={size} iconOnly aria-label="Favorite" defaultPressed>
            <Star />
          </BaseToggle>
        </div>
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    // Same heights as BaseButton
    const heights = sizes.map(size => canvas.getByRole("button", { name: size.toUpperCase() }).getBoundingClientRect().height);
    await expect(heights).toEqual([48, 40, 32, 24]);
  },
};
