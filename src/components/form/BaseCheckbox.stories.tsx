import { useState } from "react";
import { expect, fn, waitFor } from "storybook/test";
import BaseButton from "../button/BaseButton";
import BaseCheckbox from "./BaseCheckbox";
import BaseForm from "./BaseForm";
import type { FormAction } from "@omer-x/next-form-actions";
import type { Meta, StoryObj } from "@storybook/react-vite";

const CheckIcon = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2.5} className="size-3" aria-hidden>
    <path d="M3.5 8.5l3 3 6-7" />
  </svg>
);

const DashIcon = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2.5} className="size-3" aria-hidden>
    <path d="M4 8h8" />
  </svg>
);

const meta = {
  title: "Form/BaseCheckbox",
  component: BaseCheckbox,
  args: {
    name: "terms",
    label: "I accept the terms",
    className: [
      "rounded border border-neutral-400 bg-white",
      "data-checked:border-blue-600 data-checked:bg-blue-600",
      "data-indeterminate:border-blue-600 data-indeterminate:bg-blue-600",
      "data-disabled:opacity-50 focus-visible:outline-blue-500",
    ].join(" "),
    renderIndicator: <span className="text-white" />,
    icon: <CheckIcon />,
    indeterminateIcon: <DashIcon />,
    onCheckedChange: fn(),
  },
} satisfies Meta<typeof BaseCheckbox>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Checked: Story = {
  args: { defaultChecked: true },
};

export const Indeterminate: Story = {
  args: { indeterminate: true },
  play: async ({ canvas }) => {
    const box = canvas.getByRole("checkbox", { name: "I accept the terms" });
    await expect(box).toHaveAttribute("data-indeterminate");
    await expect(box).toHaveAttribute("aria-checked", "mixed");
  },
};

export const Disabled: Story = {
  args: { disabled: true, defaultChecked: true },
  play: async ({ args, canvas, userEvent }) => {
    const box = canvas.getByRole("checkbox", { name: "I accept the terms" });
    await expect(box).toHaveAttribute("data-disabled");
    await expect(box).toHaveStyle({ cursor: "default" });
    await expect(canvas.getByText("I accept the terms")).toHaveStyle({ cursor: "default" });
    await userEvent.click(box);
    await expect(box).toHaveAttribute("data-checked");
    await expect(args.onCheckedChange).not.toHaveBeenCalled();
  },
};

// Clicking the label text toggles the box, and `onCheckedChange` gets the DOM event (#55)
export const ChangeHandler: Story = {
  play: async ({ args, canvas, userEvent }) => {
    const box = canvas.getByRole("checkbox", { name: "I accept the terms" });
    await expect(box).toHaveAttribute("data-unchecked");
    await expect(box).toHaveStyle({ cursor: "pointer" });
    await expect(canvas.getByText("I accept the terms")).toHaveStyle({ cursor: "pointer" });
    await userEvent.click(canvas.getByText("I accept the terms"));
    await expect(box).toHaveAttribute("data-checked");
    await expect(args.onCheckedChange).toHaveBeenCalledOnce();
    await expect(args.onCheckedChange).toHaveBeenCalledWith(true, expect.any(Event));
  },
};

// The state is passed to a `render` function, as the kit's `CheckboxState`
export const RenderFunction: Story = {
  args: {
    defaultChecked: true,
    renderIndicator: (props, state) => <span {...props} data-testid="indicator" data-state={state.checked ? "on" : "off"} />,
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByTestId("indicator")).toHaveAttribute("data-state", "on");
  },
};

// The label around the checkbox takes its own classes, and they win over the defaults
export const LabelClassName: Story = {
  args: { labelClassName: "gap-4 text-base font-bold" },
  play: async ({ canvas }) => {
    const label = canvas.getByText("I accept the terms");
    await expect(label).toHaveClass("gap-4", "text-base", "font-bold");
    await expect(label).not.toHaveClass("gap-2", "text-sm", "font-normal");
  },
};

const FormWithCheckboxes = () => {
  const [submitted, setSubmitted] = useState("");
  const action: FormAction = (_, formData) => {
    setSubmitted(new URLSearchParams(formData as unknown as Record<string, string>).toString());
    return Promise.resolve({ status: "success", data: undefined });
  };
  return (
    <BaseForm action={action} className="flex flex-col items-start gap-3">
      <BaseCheckbox {...meta.args} name="newsletter" label="Newsletter" defaultChecked />
      <BaseCheckbox {...meta.args} name="terms" label="I accept the terms" />
      <BaseCheckbox {...meta.args} name="plan" label="Pro plan" value="pro" uncheckedValue="free" />
      <BaseButton type="submit" className="rounded border border-neutral-400 px-3">Save</BaseButton>
      <output aria-label="submitted">{submitted}</output>
    </BaseForm>
  );
};

// Inside `BaseForm`, unchecked boxes are submitted too, with their `uncheckedValue` (#17)
export const InsideForm: Story = {
  render: () => <FormWithCheckboxes />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("checkbox", { name: "Pro plan" }));
    await userEvent.click(canvas.getByRole("button", { name: "Save" }));
    await waitFor(() => expect(canvas.getByLabelText("submitted")).toHaveTextContent("newsletter=true&terms=false&plan=pro"));
  },
};

// The story args without `label`, for boxes named from elsewhere
const { label: _label, ...unlabelledArgs } = meta.args;

const PromoTable = () => (
  <table>
    <tbody>
      {[{ id: "1", name: "Coffee" }, { id: "2", name: "Tea" }].map(item => (
        <tr key={item.id}>
          <td>
            <BaseCheckbox {...unlabelledArgs} name={`promo-${item.id}`} aria-labelledby={`promo-${item.id}-name`} />
          </td>
          <td id={`promo-${item.id}-name`}>{item.name}</td>
        </tr>
      ))}
    </tbody>
  </table>
);

// Without `label`, the box is named from elsewhere (e.g. a table cell) and no `<label>` wraps it (#161)
export const LabelledByElsewhere: Story = {
  render: () => <PromoTable />,
  play: async ({ canvas, userEvent }) => {
    const box = canvas.getByRole("checkbox", { name: "Tea" });
    await expect(box.closest("label")).toBeNull();
    await userEvent.click(box);
    await expect(box).toHaveAttribute("data-checked");
  },
};

export const AriaLabel: Story = {
  render: () => (
    <div>
      <BaseCheckbox {...unlabelledArgs} aria-label="Select all rows" />
      {/* @ts-expect-error -- a checkbox without `label` needs an `aria-label` or `aria-labelledby` */}
      <BaseCheckbox {...unlabelledArgs} />
    </div>
  ),
  play: async ({ canvas }) => {
    const box = canvas.getByRole("checkbox", { name: "Select all rows" });
    await expect(box.closest("label")).toBeNull();
  },
};

// The outline appears in its own color at once, instead of fading from the text color (#197)
export const FocusOutline: Story = {
  args: { className: "border border-neutral-400 focus-visible:outline-amber-400" },
  play: async ({ canvas }) => {
    const element = canvas.getByRole("checkbox");
    await expect(getComputedStyle(element).outlineColor).toBe(getComputedStyle(element).color);
    element.focus();
    const { outlineWidth, outlineColor } = getComputedStyle(element);
    await expect(outlineWidth).toBe("2px");
    await expect(outlineColor).not.toBe(getComputedStyle(element).color);
    await expect(element.getAnimations()).toHaveLength(0);
  },
};
