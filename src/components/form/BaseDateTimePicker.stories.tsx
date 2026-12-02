import { useState } from "react";
import { expect, fn, waitFor } from "storybook/test";
import { z } from "zod";
import BaseButton from "../button/BaseButton";
import BaseDateTimePicker from "./BaseDateTimePicker";
import BaseForm from "./BaseForm";
import BaseFormField from "./BaseFormField";
import { isoToLocal } from "./dateTimeLocal";
import type { FormAction, FormActionState } from "@omer-x/next-form-actions";
import type { Meta, StoryObj } from "@storybook/react-vite";

// A neutral, Bootstrap-like look, the way an app themes the picker in its own wrapper
const inputStyles = [
  "border border-neutral-300 bg-white text-neutral-900",
  "focus:border-blue-500 focus:outline-blue-500/25",
  "data-invalid:border-red-600 disabled:opacity-60",
].join(" ");

const startsAt = "2026-11-30T11:00:00.000Z";

const meta = {
  title: "Form/BaseDateTimePicker",
  component: BaseDateTimePicker,
  args: {
    "name": "startsAt",
    "defaultValue": startsAt,
    "onValueChange": fn(),
    "className": inputStyles,
    "aria-label": "Starts at",
  },
  render: args => (
    <form aria-label="event form">
      <BaseDateTimePicker {...args} />
    </form>
  ),
} satisfies Meta<typeof BaseDateTimePicker>;

export default meta;

type Story = StoryObj<typeof meta>;

const getForm = (canvas: { getByRole: (role: string, options: { name: string }) => HTMLElement }) => (
  canvas.getByRole("form", { name: "event form" }) as HTMLFormElement
);

// Shows the ISO value in the browser's time zone and submits the ISO value, once, under `name`
export const Default: Story = {
  play: async ({ canvas }) => {
    const input = canvas.getByLabelText("Starts at");
    await expect(input).toHaveAttribute("type", "datetime-local");
    await expect(input).toHaveValue(isoToLocal(startsAt));
    await expect(input).not.toHaveAttribute("name");
    await expect(new FormData(getForm(canvas)).getAll("startsAt")).toEqual([startsAt]);
  },
};

// A picked local time is submitted and reported as an ISO instant in UTC, with the DOM event
export const Typing: Story = {
  args: { defaultValue: null },
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText("Starts at");
    await expect(new FormData(getForm(canvas)).getAll("startsAt")).toEqual([""]);

    await userEvent.type(input, "2026-12-01T09:30");
    const iso = new Date("2026-12-01T09:30").toISOString();
    await expect(args.onValueChange).toHaveBeenLastCalledWith(iso, expect.any(Event));
    await expect(new FormData(getForm(canvas)).getAll("startsAt")).toEqual([iso]);

    await userEvent.clear(input);
    await expect(args.onValueChange).toHaveBeenLastCalledWith(null, expect.any(Event));
    await expect(new FormData(getForm(canvas)).getAll("startsAt")).toEqual([""]);
  },
};

const ControlledPicker = () => {
  const [value, setValue] = useState<string | null>(startsAt);
  return (
    <div className="flex flex-col gap-2">
      <BaseDateTimePicker value={value} onValueChange={setValue} aria-label="Starts at" className={inputStyles} />
      <BaseButton onClick={() => setValue(null)} className="bg-neutral-200">Clear</BaseButton>
      <output aria-label="value">{String(value)}</output>
    </div>
  );
};

// `value` and `onValueChange` control it with ISO strings
export const Controlled: Story = {
  render: () => <ControlledPicker />,
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByLabelText("Starts at");
    const output = canvas.getByRole("status", { name: "value" });
    await expect(output).toHaveTextContent(startsAt);

    await userEvent.click(canvas.getByRole("button", { name: "Clear" }));
    await expect(input).toHaveValue("");
    await expect(output).toHaveTextContent("null");

    await userEvent.type(input, "2026-12-24T18:00");
    await expect(output).toHaveTextContent(new Date("2026-12-24T18:00").toISOString());
  },
};

// A disabled picker submits nothing, like a disabled native input
export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByLabelText("Starts at")).toBeDisabled();
    await expect(new FormData(getForm(canvas)).has("startsAt")).toBe(false);
  },
};

// The same sizes as `BaseInput`
export const Sizes: Story = {
  render: args => (
    <div className="flex flex-col items-start gap-2">
      <BaseDateTimePicker {...args} size="lg" aria-label="lg" />
      <BaseDateTimePicker {...args} size="md" aria-label="md" />
      <BaseDateTimePicker {...args} size="sm" aria-label="sm" />
      <BaseDateTimePicker {...args} size="xs" aria-label="xs" />
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByLabelText("lg")).toHaveClass("h-12");
    await expect(canvas.getByLabelText("md")).toHaveClass("h-9");
    await expect(canvas.getByLabelText("sm")).toHaveClass("h-8");
    await expect(canvas.getByLabelText("xs")).toHaveClass("h-7");
  },
};

type Saved = { sent: string };

const eventSchema = z.object({
  startsAt: z.iso.datetime(),
});

// Stands in for a server action: it validates the ISO value the form submits
const saveEvent: FormAction<Saved> = (_state, formData): Promise<FormActionState<Saved>> => {
  const result = eventSchema.safeParse({ startsAt: formData.get("startsAt") });
  if (!result.success) {
    return Promise.resolve({ status: "failure", fieldErrors: { startsAt: [{ code: "Not a date" }] } });
  }
  const sent = `${formData.getAll("startsAt").length}:${result.data.startsAt}`;
  return Promise.resolve({ status: "success", data: { sent } });
};

const EventForm = () => {
  const [sent, setSent] = useState<string>();
  return (
    <BaseForm
      action={saveEvent}
      onResult={result => setSent(result.status === "success" ? result.data.sent : result.status)}
      formatMessage={code => (code === "valueMissing" ? "Pick a date" : code)}
      className="flex w-72 flex-col gap-3"
    >
      <BaseFormField
        name="startsAt"
        label="Starts at"
        schema={eventSchema.shape.startsAt}
        renderErrors={<p className="text-sm text-red-600" />}
      >
        {/* `required` by hand until the schema sets it (#119) */}
        {() => <BaseDateTimePicker required className={inputStyles} />}
      </BaseFormField>
      <BaseButton type="submit" className="bg-neutral-200">Save</BaseButton>
      <output aria-label="sent">{sent}</output>
    </BaseForm>
  );
};

// Inside `BaseFormField`: the field's label, name and `required` apply, and the action gets one ISO value
export const InForm: Story = {
  render: () => <EventForm />,
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByLabelText("Starts at");
    const save = canvas.getByRole("button", { name: "Save" });
    const sent = canvas.getByRole("status", { name: "sent" });
    await expect(input).toBeRequired();
    await expect(input).not.toHaveAttribute("data-dirty");

    // Empty: the browser stops the submission
    await userEvent.click(save);
    await expect(await canvas.findByText("Pick a date")).toBeVisible();
    await expect(input).toHaveAttribute("aria-invalid", "true");

    await userEvent.type(input, "2026-12-01T09:30");
    await expect(input).toHaveAttribute("data-dirty");
    await userEvent.click(save);
    await waitFor(() => expect(sent).toHaveTextContent(`1:${new Date("2026-12-01T09:30").toISOString()}`));
  },
};
