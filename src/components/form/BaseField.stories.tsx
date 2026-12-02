import { useState } from "react";
import { expect, waitFor } from "storybook/test";
import { z } from "zod";
import BaseButton from "../button/BaseButton";
import BaseCheckbox from "./BaseCheckbox";
import BaseCheckboxGroup from "./BaseCheckboxGroup";
import * as BaseField from "./BaseField";
import BaseForm from "./BaseForm";
import BaseInput from "./BaseInput";
import * as BaseSlider from "./BaseSlider";
import useFieldConstraints from "./useFieldConstraints";
import type { MessageFormatter } from "./FormContext";
import type { FormAction } from "@omer-x/next-form-actions";
import type { Meta, StoryObj } from "@storybook/react-vite";

const texts: Record<string, string> = {
  valueMissing: "This field is required",
  tooShort: "At least {minimum} characters",
  rangeOverflow: "At most {maximum}",
  leaked: "This password appeared in a data breach",
};

const formatMessage: MessageFormatter = (code, params = {}) => (texts[code] ?? code)
  .replace(/\{(\w+)\}/g, (match, name: string) => (name in params ? String(params[name]) : match));

// A Bootstrap-like look, applied the way an app's themed wrapper would
const labelStyles = "text-sm font-medium";
const descriptionStyles = "text-xs text-neutral-500";
const errorStyles = "text-sm text-red-600";
const inputStyles = [
  "w-full border border-neutral-300 bg-white",
  "focus-visible:outline-blue-500",
  "data-dirty:bg-blue-50",
  "data-invalid:border-red-500",
].join(" ");

const AccountSchema = z.object({
  password: z.string().min(8),
  volume: z.number().min(0).max(80),
  topics: z.array(z.string()).optional(),
});

type Sent = { sent: string };

const saveAccount: FormAction<Sent> = (_state, formData) => {
  if (formData.get("password") === "password123") {
    return Promise.resolve({ status: "failure", fieldErrors: { password: [{ code: "leaked" }] } });
  }
  const sent = [...formData.entries()].map(([key, value]) => `${key}=${String(value)}`).join("&");
  return Promise.resolve({ status: "success", data: { sent } });
};

// A control that isn't a single `<input>` reads the field's constraints itself
const VolumeSlider = () => {
  const { min, max } = useFieldConstraints();
  return (
    <BaseSlider.Root
      defaultValue={20}
      min={Number(min)}
      max={Number(max)}
      showValue
      className="w-full text-sm"
      trackClassName="h-1 rounded bg-neutral-200"
      indicatorClassName="rounded bg-blue-500"
      thumbClassName="size-4 rounded-full border border-neutral-400 bg-white"
    />
  );
};

const AccountForm = () => {
  const [sent, setSent] = useState<string>();
  return (
    <BaseForm
      action={saveAccount}
      formatMessage={formatMessage}
      onResult={result => setSent(result.status === "success" ? result.data.sent : result.status)}
      className="flex w-80 flex-col gap-4"
    >
      <BaseField.Root name="password" schema={AccountSchema.shape.password}>
        <BaseField.Label className={labelStyles}>Password</BaseField.Label>
        <BaseField.Control type="password" render={<BaseInput className={inputStyles} />} />
        <BaseField.Description className={descriptionStyles}>At least 8 characters</BaseField.Description>
        <BaseField.Errors className={errorStyles} />
        <BaseField.Validity>
          {({ validity }) => validity.valid && <span className="text-sm text-green-700">Looks good</span>}
        </BaseField.Validity>
      </BaseField.Root>
      <BaseField.Root name="volume" schema={AccountSchema.shape.volume}>
        <BaseField.Label nativeLabel={false} render={<div />} className={labelStyles}>Volume</BaseField.Label>
        <VolumeSlider />
        <BaseField.Errors className={errorStyles} />
      </BaseField.Root>
      <BaseField.Root name="topics" schema={AccountSchema.shape.topics}>
        <BaseField.Label nativeLabel={false} render={<div />} className={labelStyles}>Topics</BaseField.Label>
        <BaseCheckboxGroup defaultValue={[]}>
          <BaseField.Item className="flex flex-col">
            <BaseCheckbox label="News" value="news" className="rounded border border-neutral-400" />
            <BaseField.Description className={descriptionStyles}>Once a week</BaseField.Description>
          </BaseField.Item>
          <BaseField.Item className="flex flex-col">
            <BaseCheckbox label="Offers" value="offers" className="rounded border border-neutral-400" />
            <BaseField.Description className={descriptionStyles}>Now and then</BaseField.Description>
          </BaseField.Item>
        </BaseCheckboxGroup>
      </BaseField.Root>
      <BaseButton type="submit" className="rounded bg-blue-600 px-3 py-1.5 text-white">Save</BaseButton>
      <output aria-label="sent">{sent}</output>
    </BaseForm>
  );
};

const meta = {
  title: "Form/BaseField",
  component: AccountForm,
} satisfies Meta<typeof AccountForm>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

// The schema gives the control its constraints, and the description describes it
export const Parts: Story = {
  play: async ({ canvas }) => {
    const password = canvas.getByLabelText("Password");
    await expect(password).toHaveAttribute("name", "password");
    await expect(password).toHaveAttribute("type", "password");
    await expect(password).toHaveAttribute("minlength", "8");
    await expect(password).toHaveAttribute("required");
    await expect(password).toHaveAccessibleDescription("At least 8 characters");
  },
};

// Base UI's field state reaches a `BaseInput` rendered through `BaseField.Control`
export const ControlState: Story = {
  play: async ({ canvas, userEvent }) => {
    const password = canvas.getByLabelText("Password");
    await userEvent.click(password);
    await expect(password).toHaveAttribute("data-focused");
    await userEvent.type(password, "a");
    await expect(password).toHaveAttribute("data-dirty");
    await expect(password).toHaveAttribute("data-filled");
    await userEvent.tab();
    await expect(password).toHaveAttribute("data-touched");
    await expect(password).not.toHaveAttribute("data-focused");
  },
};

export const Errors: Story = {
  play: async ({ canvas, userEvent }) => {
    const password = canvas.getByLabelText("Password");
    await userEvent.click(canvas.getByRole("button", { name: "Save" }));
    await expect(await canvas.findByText("This field is required")).toHaveClass("text-red-600");
    await expect(password).toHaveAttribute("data-invalid");
    await expect(password).toHaveAttribute("aria-invalid", "true");
    // Server errors for the field's name show up in the same place
    await userEvent.type(password, "password123");
    await userEvent.click(canvas.getByRole("button", { name: "Save" }));
    await expect(await canvas.findByText("This password appeared in a data breach")).toBeVisible();
  },
};

export const Validity: Story = {
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.queryByText("Looks good")).not.toBeInTheDocument();
    await userEvent.type(canvas.getByLabelText("Password"), "correct horse");
    await userEvent.click(canvas.getByRole("button", { name: "Save" }));
    await expect(await canvas.findByText("Looks good")).toBeVisible();
  },
};

// `useFieldConstraints` hands the schema's bounds to a control that isn't a single `<input>`
export const CustomControl: Story = {
  play: async ({ canvas, userEvent }) => {
    const volume = canvas.getByRole("slider", { name: "Volume" });
    await expect(volume).toHaveAttribute("max", "80");
    await expect(volume).toHaveAttribute("min", "0");
    await userEvent.type(canvas.getByLabelText("Password"), "correct horse");
    await userEvent.click(canvas.getByRole("button", { name: "Save" }));
    await waitFor(() => expect(canvas.getByRole("status", { name: "sent" })).toHaveTextContent("volume=20"));
  },
};

// Each `BaseField.Item` gives its checkbox its own description
export const Items: Story = {
  play: async ({ canvas, userEvent }) => {
    const news = canvas.getByRole("checkbox", { name: "News" });
    await expect(news).toHaveAccessibleDescription("Once a week");
    await expect(canvas.getByRole("checkbox", { name: "Offers" })).toHaveAccessibleDescription("Now and then");
    await userEvent.click(news);
    await userEvent.type(canvas.getByLabelText("Password"), "correct horse");
    await userEvent.click(canvas.getByRole("button", { name: "Save" }));
    await waitFor(() => expect(canvas.getByRole("status", { name: "sent" })).toHaveTextContent("topics=news"));
  },
};
