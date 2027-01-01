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
    await expect(toggle).toHaveStyle({ cursor: "pointer" });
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

// The thumb's right edge touches the track's inner right edge when checked (#61)
async function expectThumbAtInnerEnd(toggle: HTMLElement) {
  const thumb = toggle.firstElementChild as HTMLElement;
  // Wait for the transition to finish
  await new Promise(resolve => setTimeout(resolve, 300));
  const track = toggle.getBoundingClientRect();
  const style = getComputedStyle(toggle);
  const innerRight = track.right - parseFloat(style.borderRightWidth) - parseFloat(style.paddingRight);
  await expect(thumb.getBoundingClientRect().right).toBeCloseTo(innerRight, 1);
}

// All four sizes, checked (#61)
export const Sizes: Story = {
  render: args => (
    <div className="flex flex-col gap-3">
      {(["xs", "sm", "md", "lg"] as const).map(size => (
        <BaseSwitch key={size} {...args} size={size} label={size} defaultChecked />
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    for (const size of ["xs", "sm", "md", "lg"]) {
      await expectThumbAtInnerEnd(canvas.getByRole("switch", { name: size }));
    }
  },
};

// A border on the track doesn't change where the checked thumb stops (#61)
export const BorderedTrack: Story = {
  args: {
    defaultChecked: true,
    className: "rounded-full border-2 border-neutral-500 bg-neutral-300 data-checked:bg-blue-600",
  },
  play: async ({ canvas }) => {
    await expectThumbAtInnerEnd(canvas.getByRole("switch", { name: "Active" }));
  },
};

// The checked thumb moves to the left in right-to-left layouts (#61)
export const RightToLeft: Story = {
  args: { defaultChecked: true },
  render: args => (
    <div dir="rtl">
      <BaseSwitch {...args} />
    </div>
  ),
  play: async ({ canvas }) => {
    const toggle = canvas.getByRole("switch", { name: "Active" });
    const thumb = toggle.firstElementChild as HTMLElement;
    await new Promise(resolve => setTimeout(resolve, 300));
    const style = getComputedStyle(toggle);
    const innerLeft = toggle.getBoundingClientRect().left + parseFloat(style.borderLeftWidth) + parseFloat(style.paddingLeft);
    await expect(thumb.getBoundingClientRect().left).toBeCloseTo(innerLeft, 1);
  },
};

// The outline appears in its own color at once, instead of fading from the text color (#197)
export const FocusOutline: Story = {
  args: { className: "bg-neutral-300 focus-visible:outline-amber-400" },
  play: async ({ canvas }) => {
    const element = canvas.getByRole("switch");
    await expect(getComputedStyle(element).outlineColor).toBe(getComputedStyle(element).color);
    element.focus();
    const { outlineWidth, outlineColor } = getComputedStyle(element);
    await expect(outlineWidth).toBe("2px");
    await expect(outlineColor).not.toBe(getComputedStyle(element).color);
    await expect(element.getAnimations()).toHaveLength(0);
  },
};
