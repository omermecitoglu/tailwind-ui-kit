import { useState } from "react";
import { expect, fn, waitFor } from "storybook/test";
import { z } from "zod";
import BaseButton from "../button/BaseButton";
import BaseForm from "./BaseForm";
import BaseFormField from "./BaseFormField";
import BaseOTPField from "./BaseOTPField";
import type { FormAction, FormActionState } from "@omer-x/next-form-actions";
import type { Meta, StoryObj } from "@storybook/react-vite";

// A neutral, Bootstrap-like look, the way an app themes the OTP field in its own wrapper
const rootStyles = "text-sm";
const labelStyles = "font-medium text-neutral-800";
const inputStyles = [
  "border border-neutral-300 bg-white text-neutral-900",
  "focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/25",
  "data-invalid:border-red-600 data-disabled:opacity-60",
].join(" ");
const separatorStyles = "text-neutral-400";

const meta = {
  title: "Form/BaseOTPField",
  component: BaseOTPField,
  args: {
    length: 6,
    label: "Verification code",
    onValueChange: fn(),
    onValueInvalid: fn(),
    onValueComplete: fn(),
    className: rootStyles,
    labelClassName: labelStyles,
    inputClassName: inputStyles,
    separatorClassName: separatorStyles,
  },
} satisfies Meta<typeof BaseOTPField>;

export default meta;

type Story = StoryObj<typeof meta>;

// The label names the first slot, `getSlotLabel` the others. Typing moves to the next slot;
// the callbacks pass the DOM event, not Base UI's event details
export const Default: Story = {
  play: async ({ args, canvas, userEvent }) => {
    const first = canvas.getByRole("textbox", { name: "Verification code" });
    await expect(canvas.getAllByRole("textbox")).toHaveLength(6);
    await expect(canvas.getByRole("textbox", { name: "Character 6 of 6" })).toBeInTheDocument();
    await expect(first).toHaveAttribute("autocomplete", "one-time-code");

    await userEvent.click(first);
    await userEvent.keyboard("123456");
    await expect(args.onValueChange).toHaveBeenLastCalledWith("123456", expect.any(Event));
    await waitFor(() => expect(args.onValueComplete).toHaveBeenCalledWith("123456", expect.any(Event)));
    await expect(canvas.getByRole("group")).toHaveAttribute("data-complete");
    await expect(canvas.getByRole("textbox", { name: "Character 6 of 6" })).toHaveValue("6");
  },
};

// Backspace clears the slot and moves back
export const Deleting: Story = {
  args: { defaultValue: "123" },
  play: async ({ args, canvas, userEvent }) => {
    const third = canvas.getByRole("textbox", { name: "Character 3 of 6" });
    await userEvent.click(third);
    await userEvent.keyboard("{Backspace}");
    await expect(args.onValueChange).toHaveBeenLastCalledWith("12", expect.any(Event));
    await expect(third).toHaveValue("");
  },
};

// Pasting fills the slots from the focused one
export const Pasting: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("textbox", { name: "Verification code" }));
    await userEvent.paste("987654");
    await expect(args.onValueChange).toHaveBeenLastCalledWith("987654", expect.any(Event));
    await waitFor(() => expect(args.onValueComplete).toHaveBeenCalledWith("987654", expect.any(Event)));
  },
};

// Numeric codes reject letters and report them through `onValueInvalid`
export const RejectsCharacters: Story = {
  play: async ({ args, canvas, userEvent }) => {
    const first = canvas.getByRole("textbox", { name: "Verification code" });
    await userEvent.click(first);
    await userEvent.keyboard("a");
    await expect(args.onValueInvalid).toHaveBeenCalledWith("a", expect.any(Event));
    await expect(args.onValueChange).not.toHaveBeenCalled();
    await expect(first).toHaveValue("");
  },
};

// `validationType` and `normalizeValue`: letters and digits, upper-cased
export const Alphanumeric: Story = {
  args: {
    validationType: "alphanumeric",
    normalizeValue: value => value.toUpperCase(),
  },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("textbox", { name: "Verification code" }));
    await userEvent.keyboard("ab12");
    await expect(args.onValueChange).toHaveBeenLastCalledWith("AB12", expect.any(Event));
    await expect(canvas.getByRole("textbox", { name: "Character 2 of 6" })).toHaveValue("B");
  },
};

// `groupSize` splits the slots with a separator
export const Grouped: Story = {
  args: { groupSize: 3, separator: "–" },
  play: async ({ canvas }) => {
    const separator = canvas.getByRole("separator");
    await expect(separator).toHaveTextContent("–");
    await expect(separator.previousElementSibling).toHaveAccessibleName("Character 3 of 6");
    await expect(separator.nextElementSibling).toHaveAccessibleName("Character 4 of 6");
  },
};

// `mask` hides the characters like a password
export const Masked: Story = {
  args: { length: 4, label: "PIN", mask: true, defaultValue: "1234" },
  play: async ({ canvasElement }) => {
    const slots = canvasElement.querySelectorAll("input[type=password]");
    await expect(slots).toHaveLength(4);
  },
};

export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ args, canvas }) => {
    for (const slot of canvas.getAllByRole("textbox")) {
      await expect(slot).toBeDisabled();
    }
    await expect(canvas.getByRole("group")).toHaveAttribute("data-disabled");
    await expect(args.onValueChange).not.toHaveBeenCalled();
  },
};

// `size` takes `BaseInput`'s sizes; each slot is a square as tall as that input
export const Sizes: Story = {
  args: { length: 4 },
  render: args => (
    <div className="flex flex-col gap-4">
      {(["lg", "md", "sm", "xs"] as const).map(size => (
        <BaseOTPField key={size} {...args} size={size} label={`Size ${size}`} />
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    const boxes = ["lg", "md", "sm", "xs"].map(size => (
      canvas.getByRole("textbox", { name: `Size ${size}` }).getBoundingClientRect()
    ));
    const heights = boxes.map(box => box.height);
    await expect(heights).toEqual([48, 36, 32, 28]);
    for (const box of boxes) {
      await expect(box.width).toBe(box.height);
    }
  },
};

// Children lay out the parts by hand, here with a custom label and a line between the groups
export const Composed: Story = {
  args: {
    label: undefined,
    length: 4,
    className: "flex-row items-center gap-1.5 text-sm",
    children: (
      <>
        <label htmlFor="composed-pin" className="me-2 font-medium text-neutral-800">PIN</label>
        <BaseOTPField.Input id="composed-pin" size="sm" className={inputStyles} />
        <BaseOTPField.Input size="sm" className={inputStyles} aria-label="PIN digit 2" />
        <BaseOTPField.Separator className="h-0.5 w-3 bg-neutral-300" />
        <BaseOTPField.Input size="sm" className={inputStyles} aria-label="PIN digit 3" />
        <BaseOTPField.Input size="sm" className={inputStyles} aria-label="PIN digit 4" />
      </>
    ),
  },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("textbox", { name: "PIN" }));
    await userEvent.keyboard("4321");
    await expect(args.onValueChange).toHaveBeenLastCalledWith("4321", expect.any(Event));
    await expect(canvas.getByRole("textbox", { name: "PIN digit 4" })).toHaveValue("1");
  },
};

// The code is submitted under `name` through a hidden input
export const SubmitsValue: Story = {
  args: { name: "code", defaultValue: "123456" },
  render: args => (
    <form aria-label="code form">
      <BaseOTPField {...args} />
    </form>
  ),
  play: async ({ canvas }) => {
    const form = canvas.getByRole("form", { name: "code form" }) as HTMLFormElement;
    await expect(new FormData(form).get("code")).toBe("123456");
  },
};

type Verified = { sent: string };

// `.min(6)` rather than `.length(6)`: only a minimum makes the schema `required`
const codeSchema = z.string().min(6).max(6);

// Stands in for a server action. Any code but 123456 passes the browser and fails on the server.
const verifyCode: FormAction<Verified> = (_state, formData): Promise<FormActionState<Verified>> => {
  if (formData.get("code") !== "123456") {
    return Promise.resolve({ status: "failure", fieldErrors: { code: [{ code: "Wrong code" }] } });
  }
  return Promise.resolve({ status: "success", data: { sent: `code=${String(formData.get("code"))}` } });
};

const VerifyForm = () => {
  const [sent, setSent] = useState<string>();
  return (
    <BaseForm
      action={verifyCode}
      onResult={result => setSent(result.status === "success" ? result.data.sent : result.status)}
      className="flex w-80 flex-col gap-3"
    >
      <BaseFormField
        name="code"
        label="Code"
        schema={codeSchema}
        renderErrors={<p className="text-sm text-red-600" />}
      >
        {constraints => (
          <BaseOTPField
            length={6}
            required={constraints.required}
            groupSize={3}
            separator="–"
            className={rootStyles}
            inputClassName={inputStyles}
            separatorClassName={separatorStyles}
          />
        )}
      </BaseFormField>
      <BaseButton type="submit" className="bg-neutral-200">Verify</BaseButton>
      <output aria-label="sent">{sent}</output>
    </BaseForm>
  );
};

// Inside `BaseFormField` (through its `children`): the field's name, label and server errors apply
export const InForm: Story = {
  render: () => <VerifyForm />,
  play: async ({ canvas, userEvent }) => {
    const verify = canvas.getByRole("button", { name: "Verify" });
    const sent = canvas.getByRole("status", { name: "sent" });
    const first = canvas.getByRole("textbox", { name: "Code" });

    // An empty required code is blocked by the browser
    await userEvent.click(verify);
    await waitFor(() => expect(canvas.getByRole("group", { name: "Code" })).toHaveAttribute("data-invalid"));
    await expect(first).toHaveAttribute("data-invalid");
    await expect(sent).toBeEmptyDOMElement();

    // Server errors show under the field
    await userEvent.click(first);
    await userEvent.keyboard("111111");
    await userEvent.click(verify);
    await expect(await canvas.findByText("Wrong code")).toBeVisible();
    await waitFor(() => expect(first).toHaveAttribute("aria-invalid", "true"));

    await userEvent.click(first);
    await userEvent.keyboard("123456");
    await userEvent.click(verify);
    await waitFor(() => expect(sent).toHaveTextContent("code=123456"));
  },
};
