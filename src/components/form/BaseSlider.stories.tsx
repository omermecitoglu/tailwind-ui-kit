import { useState } from "react";
import { expect, fn, waitFor } from "storybook/test";
import { z } from "zod";
import BaseButton from "../button/BaseButton";
import BaseForm from "./BaseForm";
import BaseFormField from "./BaseFormField";
import BaseSlider from "./BaseSlider";
import type { FormAction, FormActionState } from "@omer-x/next-form-actions";
import type { Meta, StoryObj } from "@storybook/react-vite";

// A neutral, Bootstrap-like look, the way an app themes the slider in its own wrapper
const rootStyles = "w-72 text-sm data-disabled:opacity-60";
const labelStyles = "font-medium text-neutral-800";
const valueStyles = "text-neutral-600";
const trackStyles = "bg-neutral-200";
const indicatorStyles = "bg-blue-600";
const thumbStyles = "border-2 border-blue-600 bg-white shadow outline-blue-500";

const meta = {
  title: "Form/BaseSlider",
  component: BaseSlider,
  args: {
    label: "Volume",
    defaultValue: 40,
    showValue: true,
    onValueChange: fn(),
    onValueCommitted: fn(),
    className: rootStyles,
    labelClassName: labelStyles,
    valueClassName: valueStyles,
    trackClassName: trackStyles,
    indicatorClassName: indicatorStyles,
    thumbClassName: thumbStyles,
  },
} satisfies Meta<typeof BaseSlider>;

export default meta;

type Story = StoryObj<typeof meta>;

const getIndicator = (root: HTMLElement) => root.querySelector<HTMLElement>(`.${indicatorStyles}`)!;

// The label names the thumb, the value is shown as text and the indicator fills the track up to the thumb
export const Default: Story = {
  play: async ({ canvas, canvasElement }) => {
    const slider = canvas.getByRole("slider", { name: "Volume" });
    await expect(slider).toHaveAttribute("aria-valuenow", "40");
    await expect(slider).toHaveAttribute("min", "0");
    await expect(slider).toHaveAttribute("max", "100");
    await expect(canvas.getByText("40")).toBeInTheDocument();
    await expect(getIndicator(canvasElement).style.width).toBe("40%");
  },
};

// Arrow keys move by `step`, Page Up / Page Down by `largeStep`, Home / End jump to the bounds.
// `onValueChange` gets the value and the DOM event, not Base UI's event details.
export const Keyboard: Story = {
  args: { step: 5, largeStep: 20 },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.tab();
    const slider = canvas.getByRole("slider", { name: "Volume" });
    await expect(slider).toHaveFocus();

    await userEvent.keyboard("{ArrowRight}");
    await expect(slider).toHaveAttribute("aria-valuenow", "45");
    await expect(args.onValueChange).toHaveBeenLastCalledWith(45, expect.any(Event));
    await expect(args.onValueCommitted).toHaveBeenLastCalledWith(45, expect.any(Event));

    await userEvent.keyboard("{PageUp}");
    await expect(slider).toHaveAttribute("aria-valuenow", "65");
    await userEvent.keyboard("{End}");
    await expect(slider).toHaveAttribute("aria-valuenow", "100");
    await userEvent.keyboard("{Home}");
    await expect(slider).toHaveAttribute("aria-valuenow", "0");
    await expect(canvas.getByText("0")).toBeInTheDocument();
  },
};

// Pressing the control moves the thumb there
export const TrackPress: Story = {
  play: async ({ args, canvas, canvasElement, userEvent }) => {
    await userEvent.click(canvasElement.querySelector<HTMLElement>(`.${trackStyles}`)!);
    const slider = canvas.getByRole("slider", { name: "Volume" });
    await waitFor(() => expect(slider).toHaveAttribute("aria-valuenow", "50"));
    await expect(args.onValueChange).toHaveBeenCalledWith(50, expect.any(Event));
  },
};

// An array value makes a range: one thumb per value, and the indicator spans between them
export const Range: Story = {
  args: {
    label: "Price",
    defaultValue: [20, 80],
    getAriaLabel: (index: number) => (index === 0 ? "Minimum price" : "Maximum price"),
  },
  play: async ({ canvas, canvasElement, userEvent }) => {
    const minimum = canvas.getByRole("slider", { name: "Minimum price" });
    const maximum = canvas.getByRole("slider", { name: "Maximum price" });
    await expect(minimum).toHaveAttribute("aria-valuenow", "20");
    await expect(maximum).toHaveAttribute("aria-valuenow", "80");
    await expect(canvas.getByText("20 – 80")).toBeInTheDocument();
    await expect(getIndicator(canvasElement).style.width).toBe("60%");

    await userEvent.tab();
    await userEvent.tab();
    await expect(maximum).toHaveFocus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(maximum).toHaveAttribute("aria-valuenow", "79");
    await expect(canvas.getByText("20 – 79")).toBeInTheDocument();
  },
};

// `format` and `locale` format the shown value; a `showValue` function shows anything else
export const Formatted: Story = {
  args: {
    label: "Budget",
    defaultValue: [200, 800],
    min: 0,
    max: 1000,
    step: 50,
    locale: "en-US",
    format: { style: "currency", currency: "USD", maximumFractionDigits: 0 },
    showValue: (formattedValues: readonly string[]) => formattedValues.join(" to "),
    getAriaLabel: (index: number) => (index === 0 ? "Minimum budget" : "Maximum budget"),
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("$200 to $800")).toBeInTheDocument();
    await expect(canvas.getByRole("slider", { name: "Minimum budget" })).toHaveAttribute("aria-valuetext", "$200 start range");
  },
};

export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ args, canvas, canvasElement, userEvent }) => {
    const slider = canvas.getByRole("slider", { name: "Volume" });
    await expect(slider).toBeDisabled();
    await expect(canvasElement.querySelector(".w-72")).toHaveAttribute("data-disabled");
    await userEvent.click(canvasElement.querySelector<HTMLElement>(`.${trackStyles}`)!);
    await expect(slider).toHaveAttribute("aria-valuenow", "40");
    await expect(args.onValueChange).not.toHaveBeenCalled();
  },
};

// `orientation="vertical"` stacks the parts; give the root a height
export const Vertical: Story = {
  args: { orientation: "vertical", className: "h-48 text-sm" },
  play: async ({ canvas, canvasElement, userEvent }) => {
    const slider = canvas.getByRole("slider", { name: "Volume" });
    await expect(slider).toHaveAttribute("aria-orientation", "vertical");
    const track = canvasElement.querySelector<HTMLElement>(`.${trackStyles}`)!.getBoundingClientRect();
    await expect(track.height).toBeGreaterThan(track.width * 10);
    await expect(getIndicator(canvasElement).style.height).toBe("40%");
    await userEvent.tab();
    await userEvent.keyboard("{ArrowUp}");
    await expect(slider).toHaveAttribute("aria-valuenow", "41");
  },
};

// `size` sets the track's thickness and the thumbs' size
export const Sizes: Story = {
  render: args => (
    <div className="flex flex-col gap-4">
      {(["lg", "md", "sm", "xs"] as const).map(size => (
        <BaseSlider key={size} {...args} size={size} label={`Size ${size}`} />
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    const sizes = ["lg", "md", "sm", "xs"].map(size => {
      const thumb = canvas.getByRole("slider", { name: `Size ${size}` }).closest(".bg-white")!;
      const track = thumb.parentElement!;
      return [track.getBoundingClientRect().height, thumb.getBoundingClientRect().height];
    });
    const trackHeights = sizes.map(([track]) => track);
    const thumbHeights = sizes.map(([, thumb]) => thumb);
    await expect(trackHeights).toEqual([...trackHeights].sort((a, b) => b - a));
    await expect(new Set(trackHeights).size).toBe(4);
    await expect(thumbHeights).toEqual([...thumbHeights].sort((a, b) => b - a));
    await expect(new Set(thumbHeights).size).toBe(4);
  },
};

// Without a label, name the thumbs with `getAriaLabel`
export const TrackOnly: Story = {
  args: { label: undefined, showValue: false, getAriaLabel: () => "Opacity" },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("slider", { name: "Opacity" })).toBeInTheDocument();
    await expect(canvas.queryByText("40")).not.toBeInTheDocument();
  },
};

// `renderThumb` swaps the thumb's element, e.g. to show the value inside it
export const CustomThumb: Story = {
  args: {
    size: "lg",
    showValue: false,
    thumbClassName: `${thumbStyles} flex items-center justify-center`,
    renderThumb: (props, state) => (
      <div {...props}>
        {props.children}
        <span className="absolute -top-6 text-xs text-neutral-700" data-testid="bubble">
          {state.values[0]}
        </span>
      </div>
    ),
  },
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByTestId("bubble")).toHaveTextContent("40");
    await userEvent.tab();
    await userEvent.keyboard("{ArrowRight}");
    await expect(canvas.getByTestId("bubble")).toHaveTextContent("41");
  },
};

// Children lay out the parts by hand, here with the value under the track and a thin hit area
export const Composed: Story = {
  args: {
    label: undefined,
    showValue: false,
    className: "w-72 flex-col items-stretch text-sm",
    children: (
      <>
        <BaseSlider.Label className="font-medium">Brightness</BaseSlider.Label>
        <BaseSlider.Control className="py-1">
          <BaseSlider.Track size="sm" className="bg-neutral-200">
            <BaseSlider.Indicator className="bg-amber-500" />
            <BaseSlider.Thumb size="sm" className="bg-amber-500 outline-amber-500" />
          </BaseSlider.Track>
        </BaseSlider.Control>
        <BaseSlider.Value className="self-end text-xs text-neutral-600">
          {(formattedValues: readonly string[]) => `${formattedValues[0]}%`}
        </BaseSlider.Value>
      </>
    ),
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("slider", { name: "Brightness" })).toHaveAttribute("aria-valuenow", "40");
    await expect(canvas.getByText("40%")).toBeInTheDocument();
  },
};

// Each thumb submits its value under `name`, so a range sends one value per thumb
export const SubmitsValues: Story = {
  args: { name: "price", label: "Price", defaultValue: [20, 80] },
  render: args => (
    <form aria-label="price form">
      <BaseSlider {...args} />
    </form>
  ),
  play: async ({ canvas }) => {
    const form = canvas.getByRole("form", { name: "price form" }) as HTMLFormElement;
    await expect(new FormData(form).getAll("price")).toEqual(["20", "80"]);
  },
};

type Saved = { sent: string };

const ratingSchema = z.coerce.number().int().min(0).max(10);

// Stands in for a server action. A rating below 3 passes the browser and fails on the server.
const saveRating: FormAction<Saved> = (_state, formData): Promise<FormActionState<Saved>> => {
  if (Number(formData.get("rating")) < 3) {
    return Promise.resolve({ status: "failure", fieldErrors: { rating: [{ code: "Too low to be honest" }] } });
  }
  return Promise.resolve({ status: "success", data: { sent: `rating=${String(formData.get("rating"))}` } });
};

const RatingForm = () => {
  const [sent, setSent] = useState<string>();
  return (
    <BaseForm
      action={saveRating}
      onResult={result => setSent(result.status === "success" ? result.data.sent : result.status)}
      className="flex w-72 flex-col gap-3"
    >
      <BaseFormField
        name="rating"
        label="Rating"
        schema={ratingSchema}
        renderLabel={<div className="text-sm font-medium" />}
        renderErrors={<p className="text-sm text-red-600" />}
      >
        {constraints => (
          <BaseSlider
            defaultValue={1}
            min={Number(constraints.min)}
            max={Number(constraints.max)}
            showValue
            className="w-full text-sm"
            trackClassName={trackStyles}
            indicatorClassName={indicatorStyles}
            thumbClassName={thumbStyles}
          />
        )}
      </BaseFormField>
      <BaseButton type="submit" className="bg-neutral-200">Save</BaseButton>
      <output aria-label="sent">{sent}</output>
    </BaseForm>
  );
};

// Inside `BaseFormField` (through its `children`): the field's name, label, bounds and server errors apply
export const InForm: Story = {
  render: () => <RatingForm />,
  play: async ({ canvas, userEvent }) => {
    const save = canvas.getByRole("button", { name: "Save" });
    const sent = canvas.getByRole("status", { name: "sent" });
    const slider = canvas.getByRole("slider", { name: "Rating" });
    await expect(slider).toHaveAttribute("max", "10");

    // Server errors show under the field
    await userEvent.click(save);
    await expect(await canvas.findByText("Too low to be honest")).toBeVisible();

    // Focus moved to Save; put it back on the thumb
    slider.focus();
    await userEvent.keyboard("{End}");
    await userEvent.click(save);
    await waitFor(() => expect(sent).toHaveTextContent("rating=10"));
  },
};
