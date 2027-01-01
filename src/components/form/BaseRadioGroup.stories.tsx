import { useState } from "react";
import { expect, fn, waitFor } from "storybook/test";
import { z } from "zod";
import BaseButton from "../button/BaseButton";
import BaseForm from "./BaseForm";
import BaseFormField from "./BaseFormField";
import BaseRadio from "./BaseRadio";
import BaseRadioGroup from "./BaseRadioGroup";
import type { FormAction, FormActionState } from "@omer-x/next-form-actions";
import type { Meta, StoryObj } from "@storybook/react-vite";

// An app's themed radio, built on the kit's `BaseRadio`
const DressedRadio = ({ value, label, disabled }: { value: string, label: string, disabled?: boolean }) => (
  <BaseRadio
    value={value}
    label={label}
    disabled={disabled}
    labelClassName="data-disabled:opacity-50"
    className={[
      "border border-neutral-400 bg-white",
      "data-checked:border-blue-600 data-checked:bg-blue-600",
      "focus-visible:outline-blue-500",
    ].join(" ")}
    icon={<span className="size-1.5 rounded-full bg-white" data-testid={`dot-${value}`} />}
  />
);

const plans = [
  { value: "free", label: "Free" },
  { value: "pro", label: "Pro" },
  { value: "team", label: "Team" },
];

const PlanRadios = () => plans.map(plan => <DressedRadio key={plan.value} {...plan} />);

const meta = {
  title: "Form/BaseRadioGroup",
  component: BaseRadioGroup,
  args: {
    "name": "plan",
    "aria-label": "Plan",
    "defaultValue": "free",
    "className": "rounded border border-neutral-300 p-3 data-disabled:opacity-60",
    "onValueChange": fn(),
    "children": <PlanRadios />,
  },
} satisfies Meta<typeof BaseRadioGroup>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("radio", { name: "Free" })).toHaveAttribute("data-checked");
    await expect(canvas.getByTestId("dot-free")).toBeInTheDocument();
    // The indicator is only mounted for the selected radio
    await expect(canvas.queryByTestId("dot-pro")).not.toBeInTheDocument();
  },
};

// `onValueChange` gets the selected value and the DOM event, not Base UI's event details
export const ChangeHandler: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("radio", { name: "Pro" }));
    await expect(args.onValueChange).toHaveBeenCalledOnce();
    await expect(args.onValueChange).toHaveBeenCalledWith("pro", expect.any(Event));
  },
};

// Clicking the label text selects its radio
export const LabelClick: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Team"));
    await expect(canvas.getByRole("radio", { name: "Team" })).toHaveAttribute("data-checked");
    await expect(canvas.getByRole("radio", { name: "Free" })).not.toHaveAttribute("data-checked");
  },
};

// Arrow keys move the selection inside the group
export const Keyboard: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab();
    await expect(canvas.getByRole("radio", { name: "Free" })).toHaveFocus();
    await userEvent.keyboard("{ArrowDown}");
    const pro = canvas.getByRole("radio", { name: "Pro" });
    await expect(pro).toHaveFocus();
    await expect(pro).toHaveAttribute("data-checked");
  },
};

// Only the selected radio's value is submitted under the group's `name`
export const SubmitsSelectedValue: Story = {
  render: args => (
    <form aria-label="plan form">
      <BaseRadioGroup {...args} />
    </form>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("radio", { name: "Team" }));
    const form = canvas.getByRole("form", { name: "plan form" }) as HTMLFormElement;
    await expect(new FormData(form).getAll("plan")).toEqual(["team"]);
  },
};

export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("radiogroup", { name: "Plan" })).toHaveAttribute("data-disabled");
    const pro = canvas.getByRole("radio", { name: "Pro" });
    await userEvent.click(pro);
    await expect(pro).not.toHaveAttribute("data-checked");
  },
};

// A single radio can be disabled too
export const DisabledRadio: Story = {
  args: {
    children: plans.map(plan => <DressedRadio key={plan.value} {...plan} disabled={plan.value === "team"} />),
  },
  play: async ({ canvas, userEvent }) => {
    const team = canvas.getByRole("radio", { name: "Team" });
    await expect(team).toHaveAttribute("data-disabled");
    await expect(canvas.getByText("Team").closest("label")).toHaveAttribute("data-disabled");
    await expect(team).toHaveStyle({ cursor: "default" });
    await expect(canvas.getByText("Team")).toHaveStyle({ cursor: "default" });
    const other = canvas.getAllByRole("radio").find(radio => radio !== team);
    await expect(other).toHaveStyle({ cursor: "pointer" });
    await expect(other?.closest("label")).toHaveStyle({ cursor: "pointer" });
    await userEvent.click(team);
    await expect(team).not.toHaveAttribute("data-checked");
  },
};

const OnlyDirtyForm = () => {
  const [sent, setSent] = useState<string>();
  const action: FormAction<string> = (_state, formData) => Promise.resolve({
    status: "success",
    data: formData.has("plan") ? `plan=${formData.getAll("plan").join(",")}` : "nothing",
  });
  return (
    <BaseForm
      action={action}
      onlyDirty
      defaultValues={{ plan: "free" }}
      onResult={result => setSent(result.status === "success" ? result.data : result.status)}
      className="flex w-60 flex-col gap-3"
    >
      <BaseRadioGroup name="plan" aria-label="Plan" defaultValue="free">
        <PlanRadios />
      </BaseRadioGroup>
      <BaseButton type="submit" className="bg-neutral-200">Save</BaseButton>
      <output aria-label="sent">{sent}</output>
    </BaseForm>
  );
};

// With `onlyDirty`, the group is sent only when its selection differs from the default
export const OnlyDirty: Story = {
  render: () => <OnlyDirtyForm />,
  play: async ({ canvas, userEvent }) => {
    const save = canvas.getByRole("button", { name: "Save" });
    const sent = canvas.getByRole("status", { name: "sent" });

    await userEvent.click(save);
    await waitFor(() => expect(sent).toHaveTextContent("nothing"));

    await userEvent.click(canvas.getByRole("radio", { name: "Pro" }));
    await userEvent.click(save);
    await waitFor(() => expect(sent).toHaveTextContent("plan=pro"));

    // Back to the default is no change
    await userEvent.click(canvas.getByRole("radio", { name: "Free" }));
    await userEvent.click(save);
    await waitFor(() => expect(sent).toHaveTextContent("nothing"));
  },
};

type Saved = { sent: string };

// Stands in for a server action. "Team" passes the browser and fails on the server.
const savePlan: FormAction<Saved> = (_state, formData): Promise<FormActionState<Saved>> => {
  if (formData.get("plan") === "team") {
    return Promise.resolve({ status: "failure", fieldErrors: { plan: [{ code: "The team plan is full" }] } });
  }
  return Promise.resolve({ status: "success", data: { sent: `plan=${String(formData.get("plan"))}` } });
};

const PlanForm = () => {
  const [sent, setSent] = useState<string>();
  return (
    <BaseForm
      action={savePlan}
      formatMessage={code => (code === "valueMissing" ? "Pick a plan" : code)}
      onResult={result => setSent(result.status === "success" ? result.data.sent : result.status)}
      className="flex w-60 flex-col gap-3"
    >
      <BaseFormField
        name="plan"
        label="Plan"
        schema={z.enum(["free", "pro", "team"])}
        renderLabel={<div className="text-sm font-medium" />}
        nativeLabel={false}
        renderErrors={<p className="text-sm text-red-600" />}
      >
        {constraints => (
          <BaseRadioGroup required={constraints.required}>
            <PlanRadios />
          </BaseRadioGroup>
        )}
      </BaseFormField>
      <BaseButton type="submit" className="bg-neutral-200">Save</BaseButton>
      <output aria-label="sent">{sent}</output>
    </BaseForm>
  );
};

// Inside `BaseFormField` (through its `children`): the field's name, label, validation and server errors apply,
// and every radio keeps its own label
export const InForm: Story = {
  render: () => <PlanForm />,
  play: async ({ canvas, userEvent }) => {
    const save = canvas.getByRole("button", { name: "Save" });
    const sent = canvas.getByRole("status", { name: "sent" });
    await expect(canvas.getByRole("radiogroup", { name: "Plan" })).toBeInTheDocument();

    // `required` from the schema blocks an empty submit in the browser
    await userEvent.click(save);
    await expect(await canvas.findByText("Pick a plan")).toBeVisible();
    await expect(sent).toBeEmptyDOMElement();

    // Server errors show under the field
    await userEvent.click(canvas.getByRole("radio", { name: "Team" }));
    await userEvent.click(save);
    await expect(await canvas.findByText("The team plan is full")).toBeVisible();

    await userEvent.click(canvas.getByRole("radio", { name: "Pro" }));
    await userEvent.click(save);
    await waitFor(() => expect(sent).toHaveTextContent("plan=pro"));
  },
};
