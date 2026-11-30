import { faThumbsUp } from "@fortawesome/free-solid-svg-icons/faThumbsUp";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { cn } from "../../utils/cn";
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

export const Default: Story = {};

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
