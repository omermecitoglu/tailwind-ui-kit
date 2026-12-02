import { expect } from "storybook/test";
import * as BaseProgress from "./BaseProgress";
import type { Meta, StoryObj } from "@storybook/react-vite";

// A neutral, Bootstrap-like look, the way an app themes the progress bar in its own wrapper
const rootStyles = "w-72 text-sm";
const labelStyles = "font-medium text-neutral-800";
const valueStyles = "text-neutral-600";
const trackStyles = "bg-neutral-200";
const indicatorStyles = "bg-blue-600 data-complete:bg-green-600";

const meta = {
  title: "Display/BaseProgress",
  component: BaseProgress.Root,
  args: {
    value: 40,
    label: "Uploading",
    showValue: true,
    className: rootStyles,
    labelClassName: labelStyles,
    valueClassName: valueStyles,
    trackClassName: trackStyles,
    indicatorClassName: indicatorStyles,
  },
} satisfies Meta<typeof BaseProgress.Root>;

export default meta;

type Story = StoryObj<typeof meta>;

// The label names the progress bar, the value is shown as a percentage and the indicator fills that much of the track
export const Default: Story = {
  play: async ({ canvas }) => {
    const progress = canvas.getByRole("progressbar", { name: "Uploading" });
    await expect(progress).toHaveAttribute("aria-valuenow", "40");
    await expect(progress).toHaveAttribute("aria-valuemin", "0");
    await expect(progress).toHaveAttribute("aria-valuemax", "100");
    await expect(progress).toHaveAttribute("data-progressing");
    await expect(canvas.getByText("40%")).toBeInTheDocument();
    const indicator = progress.querySelector<HTMLElement>(".bg-blue-600");
    await expect(indicator!.style.width).toBe("40%");
  },
};

// `null` makes it indeterminate: no value, and the indicator fills the track and pulses
export const Indeterminate: Story = {
  args: { value: null },
  play: async ({ canvas }) => {
    const progress = canvas.getByRole("progressbar", { name: "Uploading" });
    await expect(progress).toHaveAttribute("data-indeterminate");
    await expect(progress).not.toHaveAttribute("aria-valuenow");
    await expect(canvas.queryByText("%", { exact: false })).not.toBeInTheDocument();
    const track = progress.querySelector<HTMLElement>(`.${trackStyles}`)!;
    const indicator = progress.querySelector<HTMLElement>(".bg-blue-600")!;
    await expect(indicator).toHaveAttribute("data-indeterminate");
    await expect(indicator.getBoundingClientRect().width).toBe(track.getBoundingClientRect().width);
  },
};

// At `max` it is complete, and `data-complete` restyles the indicator
export const Complete: Story = {
  args: { value: 100, label: "Uploaded" },
  play: async ({ canvas }) => {
    const progress = canvas.getByRole("progressbar", { name: "Uploaded" });
    await expect(progress).toHaveAttribute("data-complete");
    const indicator = progress.querySelector<HTMLElement>(".bg-blue-600")!;
    await expect(indicator).toHaveAttribute("data-complete");
    await expect(indicator.style.width).toBe("100%");
  },
};

// `min`, `max` and `format` change the range and the text; a `showValue` function shows anything else
export const CustomRange: Story = {
  args: {
    label: "Files",
    value: 3,
    min: 0,
    max: 12,
    format: { maximumFractionDigits: 0 },
    locale: "en-US",
    showValue: (formattedValue: string | null) => `${formattedValue} of 12 files`,
    getAriaValueText: (formattedValue: string) => `${formattedValue} files copied`,
  },
  play: async ({ canvas }) => {
    const progress = canvas.getByRole("progressbar", { name: "Files" });
    await expect(progress).toHaveAttribute("aria-valuetext", "3 files copied");
    await expect(canvas.getByText("3 of 12 files")).toBeInTheDocument();
    await expect(progress.querySelector<HTMLElement>(".bg-blue-600")!.style.width).toBe("25%");
  },
};

// `size` sets the track's height
export const Sizes: Story = {
  render: args => (
    <div className="flex flex-col gap-4">
      {(["lg", "md", "sm", "xs"] as const).map(size => (
        <BaseProgress.Root key={size} {...args} size={size} label={`Size ${size}`} />
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    const heights = ["lg", "md", "sm", "xs"].map(size => (
      canvas.getByRole("progressbar", { name: `Size ${size}` }).querySelector(`.${trackStyles}`)!.getBoundingClientRect().height
    ));
    await expect(heights).toEqual([...heights].sort((a, b) => b - a));
    await expect(new Set(heights).size).toBe(4);
  },
};

// Without a label or a value, only the track is rendered; name the progress bar with `aria-label`
export const TrackOnly: Story = {
  args: { "label": undefined, "showValue": false, "aria-label": "Sync" },
  play: async ({ canvas }) => {
    const progress = canvas.getByRole("progressbar", { name: "Sync" });
    await expect(canvas.queryByText("40%")).not.toBeInTheDocument();
    await expect(progress.querySelector(`.${trackStyles}`)).toBeInTheDocument();
  },
};

// `renderLabel` swaps the label's element and it still names the progress bar
export const CustomLabel: Story = {
  args: {
    renderLabel: props => <strong {...props} />,
  },
  play: async ({ canvas }) => {
    const label = canvas.getByText("Uploading");
    await expect(label.tagName).toBe("STRONG");
    await expect(canvas.getByRole("progressbar", { name: "Uploading" })).toBeInTheDocument();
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
        <BaseProgress.Label className="sr-only">Export</BaseProgress.Label>
        <BaseProgress.Track className="h-5 bg-neutral-200">
          <BaseProgress.Indicator className="bg-blue-600" />
          <BaseProgress.Value className="absolute inset-0 flex items-center justify-center font-medium text-neutral-900" />
        </BaseProgress.Track>
      </>
    ),
  },
  play: async ({ canvas }) => {
    const progress = canvas.getByRole("progressbar", { name: "Export" });
    const value = canvas.getByText("40%");
    await expect(progress.querySelector(".h-5")).toContainElement(value);
  },
};
