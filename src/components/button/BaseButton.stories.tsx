import { faThumbsUp } from "@fortawesome/free-solid-svg-icons/faThumbsUp";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { cn } from "cn";
import { expect } from "storybook/test";
import BaseButton from "./BaseButton";
import type { Meta, StoryObj } from "@storybook/react-vite";

const buttonStyles = cn([
  "bg-neutral-200",
  "text-neutral-900",
  "border",
  "border-neutral-300",
  "hover:bg-neutral-300",
  "focus-visible:outline-neutral-500",
  "disabled:bg-neutral-100",
  "disabled:text-neutral-400",
  "disabled:border-neutral-200",
]);

const sizes = ["lg", "md", "sm", "xs"] as const;

const meta = {
  title: "Button/BaseButton",
  component: BaseButton,
  args: {
    children: "Button",
    className: buttonStyles,
    size: "md",
    pending: false,
    disabled: false,
    focusableWhenDisabled: false,
  },
  argTypes: {
    size: { control: "inline-radio", options: sizes },
  },
} satisfies Meta<typeof BaseButton>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: "Button" });
    await userEvent.click(button);
    // The ripple must stay inside the button: its clipping layer is positioned by the button and fits in it
    const ripple = button.querySelector("span");
    await expect(ripple).toBeInTheDocument();
    const layer = ripple?.parentElement;
    await expect(layer?.offsetParent).toBe(button);
    const outer = button.getBoundingClientRect();
    const inner = layer?.getBoundingClientRect();
    await expect(inner?.left).toBeGreaterThanOrEqual(outer.left);
    await expect(inner?.top).toBeGreaterThanOrEqual(outer.top);
    await expect(inner?.right).toBeLessThanOrEqual(outer.right);
    await expect(inner?.bottom).toBeLessThanOrEqual(outer.bottom);
  },
};

export const Pending: Story = {
  args: { pending: true, children: "Pending" },
};

export const Disabled: Story = {
  args: { disabled: true, children: "Disabled" },
};

export const FocusableWhenDisabled: Story = {
  args: { disabled: true, focusableWhenDisabled: true, children: "Focusable When Disabled" },
};

export const IconOnly: Story = {
  args: { children: <FontAwesomeIcon icon={faThumbsUp} size="lg" /> },
};

export const WithIcon: Story = {
  args: {
    children: (
      <>
        <FontAwesomeIcon icon={faThumbsUp} size="lg" />
        With an Icon
      </>
    ),
  },
};

export const AllVariants: Story = {
  render: args => (
    <div className="flex flex-col gap-4">
      {sizes.map(size => (
        <div key={size} className="flex gap-4">
          <BaseButton {...args} size={size}>{size.toUpperCase()}</BaseButton>
          <BaseButton {...args} size={size} pending>Pending</BaseButton>
          <BaseButton {...args} size={size} disabled>Disabled</BaseButton>
          <BaseButton {...args} size={size} disabled focusableWhenDisabled>Focusable When Disabled</BaseButton>
          <BaseButton {...args} size={size}>
            <FontAwesomeIcon icon={faThumbsUp} size="lg" />
          </BaseButton>
          <div className="grid w-60">
            <BaseButton {...args} size={size}>Wide</BaseButton>
          </div>
          <div className="grid w-60">
            <BaseButton {...args} size={size}>
              <FontAwesomeIcon icon={faThumbsUp} size="lg" />
              Wide with an Icon
            </BaseButton>
          </div>
        </div>
      ))}
    </div>
  ),
};
