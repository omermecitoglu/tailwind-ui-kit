import { expect } from "storybook/test";
import { z } from "zod";
import BaseCheckbox from "./BaseCheckbox";
import BaseFieldset from "./BaseFieldset";
import BaseFormField from "./BaseFormField";
import BaseInput from "./BaseInput";
import type { Meta, StoryObj } from "@storybook/react-vite";

const inputStyles = "w-full border border-neutral-300 bg-white focus:outline-blue-500 data-disabled:bg-neutral-100";

const AddressFields = () => (
  <>
    <BaseFormField
      name="street"
      label="Street"
      schema={z.string()}
      control={<BaseInput className={inputStyles} />}
    />
    <BaseFormField
      name="city"
      label="City"
      schema={z.string()}
      control={<BaseInput className={inputStyles} />}
    />
  </>
);

const meta = {
  title: "Form/BaseFieldset",
  component: BaseFieldset,
  args: {
    legend: "Billing address",
    className: "w-72 rounded border border-neutral-300 p-4 data-disabled:opacity-60",
    legendClassName: "mb-1 border-b border-neutral-200 pb-2 text-neutral-800",
    children: <AddressFields />,
  },
} satisfies Meta<typeof BaseFieldset>;

export default meta;

type Story = StoryObj<typeof meta>;

// The legend names the fieldset's group for assistive technology
export const Default: Story = {
  play: async ({ canvas }) => {
    const group = canvas.getByRole("group", { name: "Billing address" });
    await expect(group.tagName).toBe("FIELDSET");
    await expect(canvas.getByRole("textbox", { name: "Street" })).toBeInTheDocument();
  },
};

// `disabled` disables every control inside and sets `data-disabled` on the fieldset and its legend
export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ canvas, userEvent }) => {
    const group = canvas.getByRole("group", { name: "Billing address" });
    await expect(group).toHaveAttribute("data-disabled");
    await expect(canvas.getByText("Billing address")).toHaveAttribute("data-disabled");
    const street = canvas.getByRole("textbox", { name: "Street" });
    await expect(street).toBeDisabled();
    await userEvent.type(street, "Main");
    await expect(street).toHaveValue("");
  },
};

// `renderLegend` swaps the legend's element and still labels the fieldset
export const CustomLegend: Story = {
  args: {
    legend: "Notifications",
    legendClassName: undefined,
    renderLegend: (props, state) => (
      <h3 {...props} className="text-sm font-medium tracking-wide text-neutral-500 uppercase">
        {props.children}
        {state.disabled && " (locked)"}
      </h3>
    ),
    children: (
      <>
        <BaseCheckbox name="email" label="Email" className="rounded border border-neutral-400 data-checked:bg-blue-600" />
        <BaseCheckbox name="sms" label="SMS" className="rounded border border-neutral-400 data-checked:bg-blue-600" />
      </>
    ),
  },
  play: async ({ canvas }) => {
    const legend = canvas.getByRole("heading", { name: "Notifications" });
    await expect(canvas.getByRole("group", { name: "Notifications" })).toContainElement(legend);
  },
};

// Without a `legend`, nothing is rendered for it; name the fieldset with `aria-label` instead
export const WithoutLegend: Story = {
  args: { "legend": undefined, "aria-label": "Address" },
  play: async ({ canvas }) => {
    const group = canvas.getByRole("group", { name: "Address" });
    await expect(group.firstElementChild).toContainElement(canvas.getByRole("textbox", { name: "Street" }));
  },
};
