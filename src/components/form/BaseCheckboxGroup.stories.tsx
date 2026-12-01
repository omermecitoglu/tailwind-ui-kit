import { useState } from "react";
import { expect, fn, waitFor } from "storybook/test";
import BaseButton from "../button/BaseButton";
import BaseCheckbox from "./BaseCheckbox";
import BaseCheckboxGroup from "./BaseCheckboxGroup";
import BaseForm from "./BaseForm";
import type { FormAction } from "@omer-x/next-form-actions";
import type { Meta, StoryObj } from "@storybook/react-vite";

const CheckIcon = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2.5} className="size-3" aria-hidden>
    <path d="M3.5 8.5l3 3 6-7" />
  </svg>
);

const DashIcon = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2.5} className="size-3" aria-hidden data-testid="dash">
    <path d="M4 8h8" />
  </svg>
);

// An app's themed checkbox, built on the kit's `BaseCheckbox`
const DressedCheckbox = ({ value, label, parent = false }: { value?: string, label: string, parent?: boolean }) => (
  <BaseCheckbox
    value={value}
    label={label}
    parent={parent}
    className={[
      "rounded border border-neutral-400 bg-white",
      "data-checked:border-blue-600 data-checked:bg-blue-600",
      "data-indeterminate:border-blue-600 data-indeterminate:bg-blue-600",
      "data-disabled:opacity-50",
      "focus-visible:outline-blue-500",
    ].join(" ")}
    renderIndicator={<span className="text-white" />}
    icon={<CheckIcon />}
    indeterminateIcon={<DashIcon />}
  />
);

const channels = [
  { value: "email", label: "Email" },
  { value: "sms", label: "SMS" },
  { value: "push", label: "Push" },
];

const ChannelBoxes = () => channels.map(channel => <DressedCheckbox key={channel.value} {...channel} />);

const meta = {
  title: "Form/BaseCheckboxGroup",
  component: BaseCheckboxGroup,
  args: {
    "name": "channels",
    "aria-label": "Channels",
    "defaultValue": ["email"],
    "className": "rounded border border-neutral-300 p-3 data-disabled:opacity-60",
    "onValueChange": fn(),
    "children": <ChannelBoxes />,
  },
} satisfies Meta<typeof BaseCheckboxGroup>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

// `onValueChange` gets the checked values and the DOM event, not Base UI's event details
export const ChangeHandler: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("checkbox", { name: "SMS" }));
    await expect(args.onValueChange).toHaveBeenCalledOnce();
    await expect(args.onValueChange).toHaveBeenCalledWith(["email", "sms"], expect.any(Event));
  },
};

// The group's `name` reaches every checkbox, so all checked values are submitted under it
export const SubmitsOneName: Story = {
  render: args => (
    <form aria-label="channels form">
      <BaseCheckboxGroup {...args} />
    </form>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("checkbox", { name: "Push" }));
    const form = canvas.getByRole("form", { name: "channels form" }) as HTMLFormElement;
    await expect(new FormData(form).getAll("channels")).toEqual(["email", "push"]);
  },
};

export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "Channels" })).toHaveAttribute("data-disabled");
    const sms = canvas.getByRole("checkbox", { name: "SMS" });
    await userEvent.click(sms);
    await expect(sms).not.toHaveAttribute("data-checked");
  },
};

// A parent checkbox checks or clears the whole group, and is indeterminate in between
export const SelectAll: Story = {
  args: {
    allValues: channels.map(channel => channel.value),
    children: (
      <>
        <DressedCheckbox parent label="All channels" />
        <div className="flex flex-col gap-2 pl-6">
          <ChannelBoxes />
        </div>
      </>
    ),
  },
  play: async ({ canvas, userEvent }) => {
    const all = canvas.getByRole("checkbox", { name: "All channels" });
    await expect(all).toHaveAttribute("data-indeterminate");
    await expect(canvas.getByTestId("dash")).toBeVisible();
    await userEvent.click(all);
    for (const channel of channels) {
      await expect(canvas.getByRole("checkbox", { name: channel.label })).toHaveAttribute("data-checked");
    }
  },
};

const OnlyDirtyForm = () => {
  const [sent, setSent] = useState<string>();
  const action: FormAction<string> = (_state, formData) => Promise.resolve({
    status: "success",
    data: formData.has("channels") ? `channels=${formData.getAll("channels").join(",")}` : "nothing",
  });
  return (
    <BaseForm
      action={action}
      onlyDirty
      defaultValues={{ channels: ["email"] }}
      onResult={result => setSent(result.status === "success" ? result.data : result.status)}
      className="flex w-60 flex-col gap-3"
    >
      <BaseCheckboxGroup name="channels" aria-label="Channels" defaultValue={["email"]}>
        <ChannelBoxes />
      </BaseCheckboxGroup>
      <BaseButton type="submit" className="bg-neutral-200">Save</BaseButton>
      <output aria-label="sent">{sent}</output>
    </BaseForm>
  );
};

// With `onlyDirty`, the group is compared as a whole against its array default (#17)
export const OnlyDirty: Story = {
  render: () => <OnlyDirtyForm />,
  play: async ({ canvas, userEvent }) => {
    const save = canvas.getByRole("button", { name: "Save" });
    const sent = canvas.getByRole("status", { name: "sent" });

    await userEvent.click(save);
    await waitFor(() => expect(sent).toHaveTextContent("nothing"));

    await userEvent.click(canvas.getByRole("checkbox", { name: "SMS" }));
    await userEvent.click(save);
    await waitFor(() => expect(sent).toHaveTextContent("channels=email,sms"));

    // Everything cleared is a change too, sent as an empty value
    await userEvent.click(canvas.getByRole("checkbox", { name: "Email" }));
    await userEvent.click(canvas.getByRole("checkbox", { name: "SMS" }));
    await userEvent.click(save);
    await waitFor(() => expect(sent).toHaveTextContent(/^channels=$/));
  },
};
