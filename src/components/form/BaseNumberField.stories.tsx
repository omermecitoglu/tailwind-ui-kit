import { useState } from "react";
import { expect, fn, waitFor } from "storybook/test";
import { z } from "zod";
import BaseButton from "../button/BaseButton";
import BaseForm from "./BaseForm";
import BaseFormField from "./BaseFormField";
import * as BaseNumberField from "./BaseNumberField";
import getFieldConstraints from "./getFieldConstraints";
import type { FormAction, FormActionState } from "@omer-x/next-form-actions";
import type { Meta, StoryObj } from "@storybook/react-vite";

// A neutral, Bootstrap-like look, the way an app themes the number field in its own wrapper
const rootStyles = "text-sm";
const labelStyles = "font-medium text-neutral-800";
const groupStyles = [
  "rounded-md border border-neutral-300 bg-white",
  "focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/25",
  "data-disabled:opacity-60",
].join(" ");
const inputStyles = "w-20 rounded-none border-x border-neutral-300 text-center text-neutral-900 focus:outline-none";
const buttonStyles = [
  "bg-neutral-100 text-neutral-700 hover:bg-neutral-200",
  "data-disabled:opacity-50 data-disabled:hover:bg-neutral-100",
].join(" ");
const decrementStyles = `${buttonStyles} rounded-none rounded-s-md`;
const incrementStyles = `${buttonStyles} rounded-none rounded-e-md`;

const meta = {
  title: "Form/BaseNumberField",
  component: BaseNumberField.Root,
  args: {
    label: "Quantity",
    defaultValue: 5,
    decrementIcon: "−",
    incrementIcon: "+",
    onValueChange: fn(),
    onValueCommitted: fn(),
    className: rootStyles,
    labelClassName: labelStyles,
    groupClassName: groupStyles,
    inputClassName: inputStyles,
    decrementClassName: decrementStyles,
    incrementClassName: incrementStyles,
  },
} satisfies Meta<typeof BaseNumberField.Root>;

export default meta;

type Story = StoryObj<typeof meta>;

// The label names the input; the buttons step the value and pass the DOM event, not Base UI's event details
export const Default: Story = {
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: "Quantity" });
    await expect(input).toHaveValue("5");

    await userEvent.click(canvas.getByRole("button", { name: "Increase" }));
    await waitFor(() => expect(input).toHaveValue("6"));
    await expect(args.onValueChange).toHaveBeenLastCalledWith(6, expect.any(Event));

    await userEvent.click(canvas.getByRole("button", { name: "Decrease" }));
    await userEvent.click(canvas.getByRole("button", { name: "Decrease" }));
    await waitFor(() => expect(input).toHaveValue("4"));
    await expect(args.onValueChange).toHaveBeenLastCalledWith(4, expect.any(Event));
  },
};

// Arrow keys step by `step`, Shift + arrows by `largeStep`, Home / End jump to `min` / `max`
export const Keyboard: Story = {
  args: { min: 0, max: 50, step: 2, largeStep: 10 },
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: "Quantity" });
    input.focus();
    await userEvent.keyboard("{ArrowUp}");
    await expect(input).toHaveValue("7");
    await expect(args.onValueCommitted).toHaveBeenLastCalledWith(7, expect.any(Event));
    await userEvent.keyboard("{Shift>}{ArrowUp}{/Shift}");
    await expect(input).toHaveValue("17");
    await userEvent.keyboard("{End}");
    await expect(input).toHaveValue("50");
    await expect(canvas.getByRole("button", { name: "Increase" })).toBeDisabled();
    await userEvent.keyboard("{Home}");
    await expect(input).toHaveValue("0");
    await expect(canvas.getByRole("button", { name: "Decrease" })).toBeDisabled();
  },
};

// Typed values are committed on blur; emptying the input gives `null`
export const Typing: Story = {
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: "Quantity" });
    await userEvent.clear(input);
    await expect(args.onValueChange).toHaveBeenLastCalledWith(null, expect.any(Event));
    await userEvent.type(input, "42");
    await expect(args.onValueChange).toHaveBeenLastCalledWith(42, expect.any(Event));
    await userEvent.tab();
    await expect(args.onValueCommitted).toHaveBeenLastCalledWith(42, expect.any(Event));
    await expect(input).toHaveValue("42");
  },
};

// `format` and `locale` format the shown value
export const Formatted: Story = {
  args: {
    label: "Price",
    defaultValue: 1234.5,
    step: 0.5,
    locale: "en-US",
    format: { style: "currency", currency: "USD" },
    inputClassName: `${inputStyles} w-28`,
  },
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: "Price" });
    await expect(input).toHaveValue("$1,234.50");
    await userEvent.click(canvas.getByRole("button", { name: "Increase" }));
    await waitFor(() => expect(input).toHaveValue("$1,235.00"));
  },
};

export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ args, canvas, canvasElement }) => {
    await expect(canvas.getByRole("textbox", { name: "Quantity" })).toBeDisabled();
    await expect(canvas.getByRole("button", { name: "Increase" })).toBeDisabled();
    await expect(canvas.getByRole("button", { name: "Decrease" })).toBeDisabled();
    await expect(canvasElement.querySelector(`.${rootStyles}`)).toHaveAttribute("data-disabled");
    await expect(args.onValueChange).not.toHaveBeenCalled();
  },
};

// `size` takes `BaseInput`'s sizes; the buttons are squares as tall as the input
export const Sizes: Story = {
  render: args => (
    <div className="flex flex-col gap-4">
      {(["lg", "md", "sm", "xs"] as const).map(size => (
        <BaseNumberField.Root key={size} {...args} size={size} label={`Size ${size}`} />
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    const heights = ["lg", "md", "sm", "xs"].map(size => {
      const input = canvas.getByRole("textbox", { name: `Size ${size}` });
      const button = input.nextElementSibling!.getBoundingClientRect();
      return [input.getBoundingClientRect().height, button.height, button.width];
    });
    const inputHeights = heights.map(([input]) => input);
    await expect(inputHeights).toEqual([...inputHeights].sort((a, b) => b - a));
    await expect(new Set(inputHeights).size).toBe(4);
    for (const [input, buttonHeight, buttonWidth] of heights) {
      await expect(buttonHeight).toBe(input);
      await expect(buttonWidth).toBe(buttonHeight);
    }
  },
};

// `scrubbable` turns the label into a scrub area: dragging it left or right changes the value
export const Scrubbable: Story = {
  args: {
    scrubbable: true,
    scrubAreaClassName: "text-neutral-800",
    scrubCursor: <span className="text-lg">↔</span>,
  },
  play: async ({ canvas }) => {
    const label = canvas.getByText("Quantity");
    const scrubArea = label.parentElement!;
    await expect(scrubArea.tagName).toBe("SPAN");
    await expect(scrubArea).toHaveClass("cursor-ew-resize");
    await expect(canvas.getByRole("textbox", { name: "Quantity" })).toHaveValue("5");
  },
};

// Without a label, `aria-label` names the input; `hideButtons` leaves the input alone
export const InputOnly: Story = {
  args: { "label": undefined, "aria-label": "Width", "hideButtons": true, "inputClassName": "w-20 border border-neutral-300" },
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: "Width" });
    await expect(canvas.queryByRole("button")).not.toBeInTheDocument();
    input.focus();
    await userEvent.keyboard("{ArrowDown}");
    await expect(input).toHaveValue("4");
  },
};

// Children lay out the parts by hand, here with the buttons stacked on the right
export const Composed: Story = {
  args: {
    label: undefined,
    className: "text-sm",
    children: (
      <>
        <BaseNumberField.ScrubArea className="font-medium text-neutral-800">
          <label htmlFor="composed-amount">Amount</label>
        </BaseNumberField.ScrubArea>
        <BaseNumberField.Group className="rounded-md border border-neutral-300 bg-white">
          <BaseNumberField.Input id="composed-amount" size="sm" className="w-20 focus:outline-blue-500" />
          <div className="flex flex-col border-s border-neutral-300">
            <BaseNumberField.Increment className="h-4 w-6 rounded-none text-[10px]" aria-label="More">▲</BaseNumberField.Increment>
            <BaseNumberField.Decrement className="h-4 w-6 rounded-none text-[10px]" aria-label="Less">▼</BaseNumberField.Decrement>
          </div>
        </BaseNumberField.Group>
      </>
    ),
  },
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: "Amount" });
    await expect(input).toHaveValue("5");
    await userEvent.click(canvas.getByRole("button", { name: "More" }));
    await waitFor(() => expect(input).toHaveValue("6"));
  },
};

// The value is submitted under `name` through a hidden input
export const SubmitsValue: Story = {
  args: { name: "quantity" },
  render: args => (
    <form aria-label="quantity form">
      <BaseNumberField.Root {...args} />
    </form>
  ),
  play: async ({ canvas }) => {
    const form = canvas.getByRole("form", { name: "quantity form" }) as HTMLFormElement;
    await expect(new FormData(form).get("quantity")).toBe("5");
  },
};

type Saved = { sent: string };

const guestsSchema = z.coerce.number().int().min(1).max(12);

// Stands in for a server action. Fewer than 2 guests passes the browser and fails on the server.
const saveGuests: FormAction<Saved> = (_state, formData): Promise<FormActionState<Saved>> => {
  if (Number(formData.get("guests")) < 2) {
    return Promise.resolve({ status: "failure", fieldErrors: { guests: [{ code: "Bring a friend" }] } });
  }
  return Promise.resolve({ status: "success", data: { sent: `guests=${String(formData.get("guests"))}` } });
};

const GuestsForm = () => {
  const [sent, setSent] = useState<string>();
  return (
    <BaseForm
      action={saveGuests}
      onResult={result => setSent(result.status === "success" ? result.data.sent : result.status)}
      className="flex w-72 flex-col gap-3"
    >
      <BaseFormField
        name="guests"
        label="Guests"
        schema={guestsSchema}
        renderErrors={<p className="text-sm text-red-600" />}
      >
        {constraints => (
          <BaseNumberField.Root
            defaultValue={1}
            min={Number(constraints.min)}
            max={Number(constraints.max)}
            required={constraints.required}
            decrementIcon="−"
            incrementIcon="+"
            className={rootStyles}
            groupClassName={`${groupStyles} data-invalid:border-red-600`}
            inputClassName={inputStyles}
            decrementClassName={decrementStyles}
            incrementClassName={incrementStyles}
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
  render: () => <GuestsForm />,
  play: async ({ canvas, userEvent }) => {
    const save = canvas.getByRole("button", { name: "Save" });
    const sent = canvas.getByRole("status", { name: "sent" });
    const input = canvas.getByRole("textbox", { name: "Guests" });
    await expect(canvas.getByRole("button", { name: "Decrease" })).toBeDisabled();

    // Server errors show under the field
    await userEvent.click(save);
    await expect(await canvas.findByText("Bring a friend")).toBeVisible();
    await waitFor(() => expect(input).toHaveAttribute("aria-invalid", "true"));

    input.focus();
    await userEvent.keyboard("{End}");
    await expect(input).toHaveValue("12");
    await userEvent.click(save);
    await waitFor(() => expect(sent).toHaveTextContent("guests=12"));
  },
};

// What a server component renders: the constraints are read up front, so `children` is a plain element (#140)
const guestsConstraints = getFieldConstraints(guestsSchema);

const ServerStyleGuestsForm = () => {
  const [sent, setSent] = useState<string>();
  return (
    <BaseForm
      action={saveGuests}
      onResult={result => setSent(result.status === "success" ? result.data.sent : result.status)}
      className="flex w-72 flex-col gap-3"
    >
      <BaseFormField name="guests" label="Guests" constraints={guestsConstraints}>
        <BaseNumberField.Root
          defaultValue={1}
          min={Number(guestsConstraints.min)}
          max={Number(guestsConstraints.max)}
          required={guestsConstraints.required}
          className={rootStyles}
          groupClassName={groupStyles}
          inputClassName={inputStyles}
        />
      </BaseFormField>
      <BaseButton type="submit" className="bg-neutral-200">Save</BaseButton>
      <output aria-label="sent">{sent}</output>
    </BaseForm>
  );
};

export const InFormWithConstraints: Story = {
  render: () => <ServerStyleGuestsForm />,
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: "Guests" });
    input.focus();
    await userEvent.keyboard("{End}");
    await expect(input).toHaveValue("12");
    await userEvent.click(canvas.getByRole("button", { name: "Save" }));
    await waitFor(() => expect(canvas.getByRole("status", { name: "sent" })).toHaveTextContent("guests=12"));
  },
};
