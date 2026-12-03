import { cn } from "cn";
import { useRef, useState } from "react";
import { expect, fn, screen, waitFor } from "storybook/test";
import BaseButton from "../button/BaseButton";
import * as BaseDialog from "./BaseDialog";
import createDialogHandle from "./createDialogHandle";
import type { Meta, StoryObj } from "@storybook/react-vite";

// A neutral, Bootstrap-like look, the way an app themes the dialog in its own wrapper
const buttonStyles = cn(
  "border border-neutral-300 bg-neutral-200 text-neutral-900",
  "hover:bg-neutral-300 focus-visible:outline-neutral-500",
);
const dangerStyles = "bg-red-600 text-white hover:bg-red-700 focus-visible:outline-red-600";
const popupStyles = "rounded-lg border border-neutral-200 bg-white p-6 text-neutral-900 shadow-lg";

const Button = (props: Parameters<typeof BaseButton>[0]) => <BaseButton {...props} className={props.className ?? buttonStyles} />;

const closeDialog = async () => {
  await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
};

const meta = {
  title: "Dialog/BaseDialog",
  component: BaseDialog.Root,
  args: {
    onOpenChange: fn(),
  },
  render: args => (
    <BaseDialog.Root {...args}>
      <BaseDialog.Trigger render={<Button />}>Delete</BaseDialog.Trigger>
      <BaseDialog.Popup className={popupStyles} renderBackdrop={<div data-testid="backdrop" />}>
        <BaseDialog.Title>Delete item?</BaseDialog.Title>
        <BaseDialog.Description className="text-neutral-600">This can&apos;t be undone.</BaseDialog.Description>
        <div className="mt-6 flex justify-end gap-2">
          <BaseDialog.Close render={<Button />}>Cancel</BaseDialog.Close>
          <BaseDialog.Close render={<Button className={dangerStyles} />}>Delete</BaseDialog.Close>
        </div>
      </BaseDialog.Popup>
    </BaseDialog.Root>
  ),
} satisfies Meta<typeof BaseDialog.Root>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Delete" }));
    const dialog = await screen.findByRole("dialog", { name: "Delete item?" });
    await expect(dialog).toHaveAccessibleDescription("This can't be undone.");
    await expect(screen.getByTestId("backdrop")).toBeInTheDocument();
    // `onOpenChange` gets the DOM event, not Base UI's event details (#55)
    await expect(args.onOpenChange).toHaveBeenCalledWith(true, expect.any(Event), expect.any(Element));

    await userEvent.click(screen.getByRole("button", { name: "Cancel" }));
    await closeDialog();
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(false, expect.any(Event), expect.any(Element));
  },
};

export const EscapeKey: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Delete" }));
    await screen.findByRole("dialog");
    await userEvent.keyboard("{Escape}");
    await closeDialog();
  },
};

const sizes = ["xs", "sm", "md", "lg"] as const;

// `size` sets the popup's width from the kit's scale
export const Sizes: Story = {
  render: () => (
    <div className="flex gap-2">
      {sizes.map(size => (
        <BaseDialog.Root key={size}>
          <BaseDialog.Trigger render={<Button />}>{size}</BaseDialog.Trigger>
          <BaseDialog.Popup size={size} className={popupStyles}>
            <BaseDialog.Title>{`Size ${size}`}</BaseDialog.Title>
            <BaseDialog.Close render={<Button />}>Close</BaseDialog.Close>
          </BaseDialog.Popup>
        </BaseDialog.Root>
      ))}
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    const widths = { xs: "w-72", sm: "w-80", md: "w-96", lg: "w-lg" };
    for (const size of sizes) {
      await userEvent.click(canvas.getByRole("button", { name: size }));
      const dialog = await screen.findByRole("dialog", { name: `Size ${size}` });
      await expect(dialog).toHaveClass(widths[size], "max-w-[calc(100vw-3rem)]");
      await userEvent.click(screen.getByRole("button", { name: "Close" }));
      await closeDialog();
    }
  },
};

export const WithoutBackdrop: Story = {
  render: () => (
    <BaseDialog.Root>
      <BaseDialog.Trigger render={<Button />}>Open</BaseDialog.Trigger>
      <BaseDialog.Popup backdrop={false} renderBackdrop={<div data-testid="backdrop" />} className={popupStyles}>
        <BaseDialog.Title>No backdrop</BaseDialog.Title>
      </BaseDialog.Popup>
    </BaseDialog.Root>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Open" }));
    await screen.findByRole("dialog");
    await expect(screen.queryByTestId("backdrop")).not.toBeInTheDocument();
  },
};

const FocusDemo = () => {
  const confirmRef = useRef<HTMLButtonElement>(null);
  return (
    <BaseDialog.Root>
      <BaseDialog.Trigger render={<Button />}>Open</BaseDialog.Trigger>
      <BaseDialog.Popup initialFocus={confirmRef} className={popupStyles}>
        <BaseDialog.Title>Focus</BaseDialog.Title>
        <div className="mt-6 flex justify-end gap-2">
          <BaseDialog.Close render={<Button />}>Cancel</BaseDialog.Close>
          <BaseDialog.Close ref={confirmRef} render={<Button className={dangerStyles} />}>Confirm</BaseDialog.Close>
        </div>
      </BaseDialog.Popup>
    </BaseDialog.Root>
  );
};

// `initialFocus` picks the element focused on open
export const InitialFocus: Story = {
  render: () => <FocusDemo />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Open" }));
    await waitFor(() => expect(screen.getByRole("button", { name: "Confirm" })).toHaveFocus());
  },
};

const ControlledDemo = () => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open from state</Button>
      <span data-testid="state">{open ? "open" : "closed"}</span>
      <BaseDialog.Root open={open} onOpenChange={setOpen}>
        <BaseDialog.Popup className={popupStyles}>
          <BaseDialog.Title>Controlled</BaseDialog.Title>
          <BaseDialog.Close render={<Button />}>Close</BaseDialog.Close>
        </BaseDialog.Popup>
      </BaseDialog.Root>
    </>
  );
};

export const Controlled: Story = {
  render: () => <ControlledDemo />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Open from state" }));
    await screen.findByRole("dialog", { name: "Controlled" });
    await userEvent.click(screen.getByRole("button", { name: "Close" }));
    await closeDialog();
    await expect(canvas.getByTestId("state")).toHaveTextContent("closed");
  },
};

// Several triggers on a controlled dialog: `onOpenChange` tells which one opened it (#141)
const ControlledTriggersDemo = () => {
  const [open, setOpen] = useState(false);
  const [triggerId, setTriggerId] = useState<string | null>(null);
  return (
    <BaseDialog.Root
      open={open}
      triggerId={triggerId}
      onOpenChange={(nextOpen, _event, trigger) => {
        setOpen(nextOpen);
        setTriggerId(trigger?.id ?? null);
      }}
    >
      <BaseDialog.Trigger id="edit-alpha" render={<Button />}>Edit Alpha</BaseDialog.Trigger>
      <BaseDialog.Trigger id="edit-beta" render={<Button />}>Edit Beta</BaseDialog.Trigger>
      <BaseDialog.Popup className={popupStyles}>
        <BaseDialog.Title>{`Editing ${triggerId === "edit-beta" ? "Beta" : "Alpha"}`}</BaseDialog.Title>
        <BaseDialog.Close render={<Button />}>Close</BaseDialog.Close>
      </BaseDialog.Popup>
    </BaseDialog.Root>
  );
};

export const ControlledTriggers: Story = {
  render: () => <ControlledTriggersDemo />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Edit Beta" }));
    await screen.findByRole("dialog", { name: "Editing Beta" });
    await userEvent.click(screen.getByRole("button", { name: "Close" }));
    await closeDialog();
    await userEvent.click(canvas.getByRole("button", { name: "Edit Alpha" }));
    await screen.findByRole("dialog", { name: "Editing Alpha" });
  },
};

const deleteDialog = createDialogHandle<{ id: string, name: string }>();

const items = [
  { id: "1", name: "Alpha" },
  { id: "2", name: "Beta" },
];

// Triggers anywhere on the page share one dialog through a handle, and pass it a payload
export const Handle: Story = {
  render: () => (
    <>
      <ul className="flex flex-col gap-2">
        {items.map(item => (
          <li key={item.id}>
            <BaseDialog.Trigger handle={deleteDialog} payload={item} render={<Button />}>
              {`Delete ${item.name}`}
            </BaseDialog.Trigger>
          </li>
        ))}
      </ul>
      <Button className={`mt-2 ${buttonStyles}`} onClick={() => deleteDialog.openWithPayload({ id: "3", name: "Gamma" })}>
        Open from code
      </Button>
      <BaseDialog.Root handle={deleteDialog}>
        {({ payload }) => payload && (
          <BaseDialog.Popup size="sm" className={popupStyles}>
            <BaseDialog.Title>{`Delete ${payload.name}?`}</BaseDialog.Title>
            <BaseDialog.Close render={<Button />}>Cancel</BaseDialog.Close>
          </BaseDialog.Popup>
        )}
      </BaseDialog.Root>
    </>
  ),
  play: async ({ canvas, userEvent }) => {
    await expect(deleteDialog.isOpen).toBe(false);

    await userEvent.click(canvas.getByRole("button", { name: "Delete Beta" }));
    await screen.findByRole("dialog", { name: "Delete Beta?" });
    await expect(deleteDialog.isOpen).toBe(true);
    // The page behind a modal dialog is hidden from assistive technology
    await expect(canvas.getByRole("button", { name: "Delete Beta", hidden: true })).toHaveAttribute("data-popup-open");
    await userEvent.click(screen.getByRole("button", { name: "Cancel" }));
    await closeDialog();
    await expect(deleteDialog.isOpen).toBe(false);

    await userEvent.click(canvas.getByRole("button", { name: "Open from code" }));
    await screen.findByRole("dialog", { name: "Delete Gamma?" });
    deleteDialog.close();
    await closeDialog();
  },
};

// A dialog opened from another one stacks on top of it, without a second backdrop
export const Nested: Story = {
  render: () => (
    <BaseDialog.Root>
      <BaseDialog.Trigger render={<Button />}>Edit</BaseDialog.Trigger>
      <BaseDialog.Popup className={popupStyles}>
        <BaseDialog.Title>Edit item</BaseDialog.Title>
        <BaseDialog.Root>
          <BaseDialog.Trigger render={<Button />}>Delete</BaseDialog.Trigger>
          <BaseDialog.Popup size="sm" className={popupStyles}>
            <BaseDialog.Title>Delete item?</BaseDialog.Title>
            <BaseDialog.Close render={<Button />}>Cancel</BaseDialog.Close>
          </BaseDialog.Popup>
        </BaseDialog.Root>
      </BaseDialog.Popup>
    </BaseDialog.Root>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Edit" }));
    const outer = await screen.findByRole("dialog", { name: "Edit item" });
    await userEvent.click(screen.getByRole("button", { name: "Delete" }));
    const inner = await screen.findByRole("dialog", { name: "Delete item?" });
    await expect(outer).toHaveAttribute("data-nested-dialog-open");
    await expect(inner).toHaveAttribute("data-nested");
    await userEvent.click(screen.getByRole("button", { name: "Cancel" }));
    await waitFor(() => expect(inner).not.toBeInTheDocument());
    await expect(outer).toBeInTheDocument();
  },
};

// A class on the `renderBackdrop` element replaces the kit's conflicting class instead of joining it (#14)
export const BackdropClassName: Story = {
  render: () => (
    <BaseDialog.Root>
      <BaseDialog.Trigger render={<Button />}>Open</BaseDialog.Trigger>
      <BaseDialog.Popup renderBackdrop={<div data-testid="backdrop" className="opacity-50" />} className={popupStyles}>
        <BaseDialog.Title>Backdrop</BaseDialog.Title>
      </BaseDialog.Popup>
    </BaseDialog.Root>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Open" }));
    const backdrop = await screen.findByTestId("backdrop");
    await expect(backdrop).toHaveClass("opacity-50");
    await expect(backdrop).not.toHaveClass("opacity-20");
  },
};
