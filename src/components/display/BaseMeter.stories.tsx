import { expect } from "storybook/test";
import * as BaseMeter from "./BaseMeter";
import type { Meta, StoryObj } from "@storybook/react-vite";

// A neutral, Bootstrap-like look, the way an app themes the meter in its own wrapper
const rootStyles = "w-72 text-sm";
const labelStyles = "font-medium text-neutral-800";
const valueStyles = "text-neutral-600";
const trackStyles = "bg-neutral-200";
const indicatorStyles = "bg-blue-600";

const meta = {
  title: "Display/BaseMeter",
  component: BaseMeter.Root,
  args: {
    value: 24,
    label: "Storage used",
    showValue: true,
    className: rootStyles,
    labelClassName: labelStyles,
    valueClassName: valueStyles,
    trackClassName: trackStyles,
    indicatorClassName: indicatorStyles,
  },
} satisfies Meta<typeof BaseMeter.Root>;

export default meta;

type Story = StoryObj<typeof meta>;

// The label names the meter, the value is shown as a percentage and the indicator fills that much of the track
export const Default: Story = {
  play: async ({ canvas }) => {
    const meter = canvas.getByRole("meter", { name: "Storage used" });
    await expect(meter).toHaveAttribute("aria-valuenow", "24");
    await expect(meter).toHaveAttribute("aria-valuemin", "0");
    await expect(meter).toHaveAttribute("aria-valuemax", "100");
    await expect(canvas.getByText("24%")).toBeInTheDocument();
    const indicator = meter.querySelector(`.${indicatorStyles}`);
    await expect((indicator as HTMLElement).style.width).toBe("24%");
  },
};

// `min`, `max` and `format` change the range and the text; a `showValue` function shows anything else
export const CustomRange: Story = {
  args: {
    label: "Battery",
    value: 3.5,
    min: 0,
    max: 5,
    format: { maximumFractionDigits: 1 },
    locale: "en-US",
    showValue: (formattedValue: string) => `${formattedValue} of 5 kWh`,
    getAriaValueText: (formattedValue: string) => `${formattedValue} kilowatt-hours`,
    indicatorClassName: "bg-green-600",
  },
  play: async ({ canvas }) => {
    const meter = canvas.getByRole("meter", { name: "Battery" });
    await expect(meter).toHaveAttribute("aria-valuetext", "3.5 kilowatt-hours");
    await expect(canvas.getByText("3.5 of 5 kWh")).toBeInTheDocument();
    await expect(meter.querySelector<HTMLElement>(".bg-green-600")!.style.width).toBe("70%");
  },
};

// Values outside the range are clamped
export const Clamped: Story = {
  args: { value: 140 },
  play: async ({ canvas }) => {
    const meter = canvas.getByRole("meter", { name: "Storage used" });
    await expect(meter).toHaveAttribute("aria-valuenow", "100");
    await expect(canvas.getByText("100%")).toBeInTheDocument();
  },
};

// `size` sets the track's height
export const Sizes: Story = {
  render: args => (
    <div className="flex flex-col gap-4">
      {(["lg", "md", "sm", "xs"] as const).map(size => (
        <BaseMeter.Root key={size} {...args} size={size} label={`Size ${size}`} />
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    const heights = ["lg", "md", "sm", "xs"].map(size => (
      canvas.getByRole("meter", { name: `Size ${size}` }).querySelector(`.${trackStyles}`)!.getBoundingClientRect().height
    ));
    await expect(heights).toEqual([...heights].sort((a, b) => b - a));
    await expect(new Set(heights).size).toBe(4);
  },
};

// Without a label or a value, only the track is rendered; name the meter with `aria-label`
export const TrackOnly: Story = {
  args: { "label": undefined, "showValue": false, "aria-label": "Quota" },
  play: async ({ canvas }) => {
    const meter = canvas.getByRole("meter", { name: "Quota" });
    await expect(canvas.queryByText("24%")).not.toBeInTheDocument();
    await expect(meter.querySelector(`.${trackStyles}`)).toBeInTheDocument();
  },
};

// `renderLabel` swaps the label's element and it still names the meter
export const CustomLabel: Story = {
  args: {
    renderLabel: props => <strong {...props} />,
  },
  play: async ({ canvas }) => {
    const label = canvas.getByText("Storage used");
    await expect(label.tagName).toBe("STRONG");
    await expect(canvas.getByRole("meter", { name: "Storage used" })).toBeInTheDocument();
  },
};

// Children lay out the parts by hand, here with the value inside the track
export const Composed: Story = {
  args: {
    label: undefined,
    showValue: false,
    className: "w-72 text-xs",
    children: (
      <>
        <BaseMeter.Label className="sr-only">Upload quota</BaseMeter.Label>
        <BaseMeter.Track className="h-5 bg-neutral-200">
          <BaseMeter.Indicator className="bg-blue-600" />
          <BaseMeter.Value className="absolute inset-0 flex items-center justify-center font-medium text-neutral-900" />
        </BaseMeter.Track>
      </>
    ),
  },
  play: async ({ canvas }) => {
    const meter = canvas.getByRole("meter", { name: "Upload quota" });
    const value = canvas.getByText("24%");
    await expect(meter.querySelector(".h-5")).toContainElement(value);
  },
};
