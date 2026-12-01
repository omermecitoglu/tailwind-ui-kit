import { expect, fn } from "storybook/test";
import BaseSwitch from "./BaseSwitch";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Form/BaseSwitch",
  component: BaseSwitch,
  args: {
    name: "active",
    label: "Active",
    className: "rounded-full bg-neutral-300 data-checked:bg-blue-600 focus-visible:outline-blue-500",
    renderThumb: <span className="rounded-full bg-white" />,
    onCheckedChange: fn(),
  },
} satisfies Meta<typeof BaseSwitch>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

// `onCheckedChange` gets the new state and the DOM event, not Base UI's event details (#55)
export const ChangeHandler: Story = {
  play: async ({ args, canvas, userEvent }) => {
    const toggle = canvas.getByRole("switch", { name: "Active" });
    await userEvent.click(toggle);
    await expect(toggle).toHaveAttribute("data-checked");
    await expect(args.onCheckedChange).toHaveBeenCalledOnce();
    await expect(args.onCheckedChange).toHaveBeenCalledWith(true, expect.any(Event));
  },
};

// The state is passed to a `render` function, as the kit's `SwitchState`
export const RenderFunction: Story = {
  args: {
    defaultChecked: true,
    renderThumb: (props, state) => <span {...props} data-testid="thumb" data-state={state.checked ? "on" : "off"} />,
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByTestId("thumb")).toHaveAttribute("data-state", "on");
  },
};

// The label around the switch takes its own classes, and they win over the defaults (#15)
export const LabelClassName: Story = {
  args: { labelClassName: "gap-4 text-base font-bold" },
  play: async ({ canvas }) => {
    const label = canvas.getByText("Active");
    await expect(label).toHaveClass("gap-4", "text-base", "font-bold");
    await expect(label).not.toHaveClass("gap-2", "text-sm", "font-normal");
  },
};
