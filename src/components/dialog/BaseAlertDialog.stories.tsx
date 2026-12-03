import { cn } from "cn";
import { expect, fn, screen, waitFor } from "storybook/test";
import BaseButton from "../button/BaseButton";
import * as BaseAlertDialog from "./BaseAlertDialog";
import * as BaseDialog from "./BaseDialog";
import createAlertDialogHandle from "./createAlertDialogHandle";
import type { Meta, StoryObj } from "@storybook/react-vite";

// A neutral, Bootstrap-like look, the way an app themes the alert dialog in its own wrapper
const buttonStyles = cn(
  "border border-neutral-300 bg-neutral-200 text-neutral-900",
  "hover:bg-neutral-300 focus-visible:outline-neutral-500",
);
const dangerStyles = "bg-red-600 text-white hover:bg-red-700 focus-visible:outline-red-600";
const popupStyles = "rounded-lg border border-neutral-200 bg-white p-6 text-neutral-900 shadow-lg";

const Button = (props: Parameters<typeof BaseButton>[0]) => <BaseButton {...props} className={props.className ?? buttonStyles} />;

const closeAlertDialog = async () => {
  await waitFor(() => expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument());
};

const meta = {
  title: "Dialog/BaseAlertDialog",
  component: BaseAlertDialog.Root,
  args: {
    onOpenChange: fn(),
  },
  render: args => (
    <BaseAlertDialog.Root {...args}>
      <BaseAlertDialog.Trigger render={<Button />}>Discard draft</BaseAlertDialog.Trigger>
      <BaseAlertDialog.Popup size="sm" className={popupStyles} renderBackdrop={<div data-testid="backdrop" />}>
        <BaseAlertDialog.Title>Discard draft?</BaseAlertDialog.Title>
        <BaseAlertDialog.Description className="text-neutral-600">You can&apos;t undo this action.</BaseAlertDialog.Description>
        <div className="mt-6 flex justify-end gap-2">
          <BaseAlertDialog.Close render={<Button />}>Cancel</BaseAlertDialog.Close>
          <BaseAlertDialog.Close render={<Button className={dangerStyles} />}>Discard</BaseAlertDialog.Close>
        </div>
      </BaseAlertDialog.Popup>
    </BaseAlertDialog.Root>
  ),
} satisfies Meta<typeof BaseAlertDialog.Root>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Discard draft" }));
    const dialog = await screen.findByRole("alertdialog", { name: "Discard draft?" });
    await expect(dialog).toHaveAccessibleDescription("You can't undo this action.");
    await expect(dialog).toHaveClass("w-80");
    await expect(args.onOpenChange).toHaveBeenCalledWith(true, expect.any(Event), expect.any(Element));

    await userEvent.click(screen.getByRole("button", { name: "Discard" }));
    await closeAlertDialog();
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(false, expect.any(Event), expect.any(Element));
  },
};

// Unlike `BaseDialog`, an outside press doesn't close it: the user has to answer
export const OutsidePress: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Discard draft" }));
    const dialog = await screen.findByRole("alertdialog");
    await userEvent.click(screen.getByTestId("backdrop"));
    await expect(dialog).toBeInTheDocument();
    await expect(dialog).toHaveAttribute("data-open");
  },
};

export const EscapeKey: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Discard draft" }));
    await screen.findByRole("alertdialog");
    await userEvent.keyboard("{Escape}");
    await closeAlertDialog();
  },
};

const removeAlert = createAlertDialogHandle<{ id: string, name: string }>();

const members = [
  { id: "1", name: "Alpha" },
  { id: "2", name: "Beta" },
];

// Triggers anywhere on the page share one alert dialog through a handle, and pass it a payload
export const Handle: Story = {
  render: () => (
    <>
      <ul className="flex flex-col gap-2">
        {members.map(member => (
          <li key={member.id}>
            <BaseAlertDialog.Trigger handle={removeAlert} payload={member} render={<Button />}>
              {`Remove ${member.name}`}
            </BaseAlertDialog.Trigger>
          </li>
        ))}
      </ul>
      <Button className={`mt-2 ${buttonStyles}`} onClick={() => removeAlert.openWithPayload({ id: "3", name: "Gamma" })}>
        Open from code
      </Button>
      <BaseAlertDialog.Root handle={removeAlert}>
        {({ payload }) => payload && (
          <BaseAlertDialog.Popup size="sm" className={popupStyles}>
            <BaseAlertDialog.Title>{`Remove ${payload.name}?`}</BaseAlertDialog.Title>
            <BaseAlertDialog.Close render={<Button />}>Cancel</BaseAlertDialog.Close>
          </BaseAlertDialog.Popup>
        )}
      </BaseAlertDialog.Root>
    </>
  ),
  play: async ({ canvas, userEvent }) => {
    await expect(removeAlert.isOpen).toBe(false);

    await userEvent.click(canvas.getByRole("button", { name: "Remove Beta" }));
    await screen.findByRole("alertdialog", { name: "Remove Beta?" });
    await expect(removeAlert.isOpen).toBe(true);
    await userEvent.click(screen.getByRole("button", { name: "Cancel" }));
    await closeAlertDialog();
    await expect(removeAlert.isOpen).toBe(false);

    await userEvent.click(canvas.getByRole("button", { name: "Open from code" }));
    await screen.findByRole("alertdialog", { name: "Remove Gamma?" });
    removeAlert.close();
    await closeAlertDialog();
  },
};

// An alert dialog opened from a dialog stacks on top of it, like a nested dialog
export const InsideDialog: Story = {
  render: () => (
    <BaseDialog.Root>
      <BaseDialog.Trigger render={<Button />}>Edit</BaseDialog.Trigger>
      <BaseDialog.Popup className={popupStyles}>
        <BaseDialog.Title>Edit item</BaseDialog.Title>
        <BaseAlertDialog.Root>
          <BaseAlertDialog.Trigger render={<Button />}>Delete</BaseAlertDialog.Trigger>
          <BaseAlertDialog.Popup size="sm" className={popupStyles}>
            <BaseAlertDialog.Title>Delete item?</BaseAlertDialog.Title>
            <BaseAlertDialog.Close render={<Button />}>Cancel</BaseAlertDialog.Close>
          </BaseAlertDialog.Popup>
        </BaseAlertDialog.Root>
      </BaseDialog.Popup>
    </BaseDialog.Root>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Edit" }));
    const outer = await screen.findByRole("dialog", { name: "Edit item" });
    await userEvent.click(screen.getByRole("button", { name: "Delete" }));
    const inner = await screen.findByRole("alertdialog", { name: "Delete item?" });
    await expect(outer).toHaveAttribute("data-nested-dialog-open");
    await expect(inner).toHaveAttribute("data-nested");
    await userEvent.click(screen.getByRole("button", { name: "Cancel" }));
    await waitFor(() => expect(inner).not.toBeInTheDocument());
    await expect(outer).toBeInTheDocument();
  },
};
