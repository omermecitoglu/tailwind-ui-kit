import { cn } from "cn";
import { type ComponentProps } from "react";
import { expect, fn, screen, waitFor } from "storybook/test";
import BaseButton from "../button/BaseButton";
import * as BasePopover from "./BasePopover";
import createPopoverHandle from "./createPopoverHandle";
import type { Meta, StoryObj } from "@storybook/react-vite";

// A neutral, Bootstrap-like look, the way an app themes the popover in its own wrapper
const buttonStyles = cn(
  "border border-neutral-300 bg-neutral-200 text-neutral-900",
  "hover:bg-neutral-300 focus-visible:outline-neutral-500",
);
const popupStyles = cn(
  "w-64 rounded-md border border-neutral-300 bg-white p-4 text-sm text-neutral-900 shadow-lg",
  "dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-100",
);
const arrowStyles = cn(
  "size-3 rotate-45 border-neutral-300 bg-white dark:border-neutral-700 dark:bg-neutral-900",
  "data-[side=bottom]:-top-1.5 data-[side=bottom]:border-t data-[side=bottom]:border-l",
  "data-[side=top]:-bottom-1.5 data-[side=top]:border-r data-[side=top]:border-b",
  "data-[side=left]:-right-1.5 data-[side=left]:border-t data-[side=left]:border-r",
  "data-[side=right]:-left-1.5 data-[side=right]:border-b data-[side=right]:border-l",
);
const titleStyles = "mb-1 font-semibold";
const descriptionStyles = "text-neutral-600 dark:text-neutral-400";
const closeStyles = "mt-3 rounded px-2 py-1 text-xs underline";

const Button = (props: ComponentProps<typeof BaseButton>) => (
  <BaseButton {...props} className={props.className ?? buttonStyles} />
);

const closePopover = async (name: string) => {
  await waitFor(() => expect(screen.queryByRole("dialog", { name })).not.toBeInTheDocument());
};

const meta = {
  title: "Overlay/BasePopover",
  component: BasePopover.Root,
  args: {
    onOpenChange: fn(),
  },
  render: args => (
    <div className="p-8">
      <BasePopover.Root {...args}>
        <BasePopover.Trigger render={<Button />}>Notifications</BasePopover.Trigger>
        <BasePopover.Popup className={popupStyles} sideOffset={8}>
          <BasePopover.Arrow className={arrowStyles} />
          <BasePopover.Title className={titleStyles}>Notifications</BasePopover.Title>
          <BasePopover.Description className={descriptionStyles}>You are all caught up.</BasePopover.Description>
          <BasePopover.Close className={closeStyles}>Dismiss</BasePopover.Close>
        </BasePopover.Popup>
      </BasePopover.Root>
    </div>
  ),
} satisfies Meta<typeof BasePopover.Root>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Notifications" });
    await userEvent.click(trigger);
    // The title names the popup and the description describes it
    const popup = await screen.findByRole("dialog", { name: "Notifications" });
    await expect(popup).toHaveAccessibleDescription("You are all caught up.");
    await waitFor(() => expect(popup).toBeVisible());
    await expect(popup).toHaveAttribute("data-side", "bottom");
    await expect(popup).toHaveAttribute("data-open");
    await expect(popup.querySelector("[data-side]")).toHaveAttribute("data-side", "bottom");
    await expect(trigger).toHaveAttribute("data-popup-open");
    // `onOpenChange` gets the DOM event, not Base UI's event details (#55)
    await expect(args.onOpenChange).toHaveBeenCalledWith(true, expect.any(Event), expect.any(Element));
    // Focus moves to the first tabbable element inside the popup
    await waitFor(() => expect(screen.getByRole("button", { name: "Dismiss" })).toHaveFocus());

    await userEvent.click(screen.getByRole("button", { name: "Dismiss" }));
    await closePopover("Notifications");
    await expect(trigger).not.toHaveAttribute("data-popup-open");
    await waitFor(() => expect(trigger).toHaveFocus());
  },
};

// Escape and a click outside both close the popover
export const Dismiss: Story = {
  play: async ({ canvas, canvasElement, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Notifications" });
    await userEvent.click(trigger);
    await screen.findByRole("dialog", { name: "Notifications" });
    await userEvent.keyboard("{Escape}");
    await closePopover("Notifications");

    await userEvent.click(trigger);
    await screen.findByRole("dialog", { name: "Notifications" });
    await userEvent.click(canvasElement);
    await closePopover("Notifications");
  },
};

// `openOnHover` also opens the popover when the pointer rests on the trigger
export const OpenOnHover: Story = {
  render: () => (
    <BasePopover.Root>
      <BasePopover.Trigger render={<Button />} openOnHover delay={0}>Profile</BasePopover.Trigger>
      <BasePopover.Popup className={popupStyles} sideOffset={8}>
        <BasePopover.Title className={titleStyles}>Jane Doe</BasePopover.Title>
        <BasePopover.Description className={descriptionStyles}>Product designer</BasePopover.Description>
      </BasePopover.Popup>
    </BasePopover.Root>
  ),
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Profile" });
    await userEvent.hover(trigger);
    await screen.findByRole("dialog", { name: "Jane Doe" });
    await userEvent.unhover(trigger);
    await closePopover("Jane Doe");
  },
};

// A modal popover with a backdrop: the rest of the page ignores the pointer until it closes
export const Modal: Story = {
  render: () => (
    <BasePopover.Root modal>
      <BasePopover.Trigger render={<Button />}>Filters</BasePopover.Trigger>
      <BasePopover.Popup
        className={popupStyles}
        sideOffset={8}
        backdrop
        renderBackdrop={<div data-testid="backdrop" className="bg-black/10" />}
      >
        <BasePopover.Title className={titleStyles}>Filters</BasePopover.Title>
        <BasePopover.Description className={descriptionStyles}>Narrow down the results.</BasePopover.Description>
        <BasePopover.Close className={closeStyles}>Apply</BasePopover.Close>
      </BasePopover.Popup>
    </BasePopover.Root>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Filters" }));
    await screen.findByRole("dialog", { name: "Filters" });
    const backdrop = screen.getByTestId("backdrop");
    // The kit's layout and the backdrop's own classes are merged
    await expect(backdrop).toHaveClass("fixed", "inset-0", "bg-black/10");
    await userEvent.click(screen.getByRole("button", { name: "Apply" }));
    await closePopover("Filters");
    await waitFor(() => expect(screen.queryByTestId("backdrop")).not.toBeInTheDocument());
  },
};

type Contact = { id: string, name: string, email: string };

const contactPopover = createPopoverHandle<Contact>();

const contacts: Contact[] = [
  { id: "ada", name: "Ada Lovelace", email: "ada@example.com" },
  { id: "alan", name: "Alan Turing", email: "alan@example.com" },
];

const HandleDemo = () => (
  <div className="flex gap-2">
    {contacts.map(contact => (
      <BasePopover.Trigger
        key={contact.id}
        id={`contact-${contact.id}`}
        handle={contactPopover}
        payload={contact}
        render={<Button />}
      >
        {contact.name}
      </BasePopover.Trigger>
    ))}
    <Button onClick={() => contactPopover.open("contact-alan")}>Show from code</Button>
    <BasePopover.Root handle={contactPopover}>
      {({ payload }) => payload && (
        <BasePopover.Popup className={popupStyles} sideOffset={8}>
          <BasePopover.Arrow className={arrowStyles} />
          <BasePopover.Viewport>
            <BasePopover.Title className={titleStyles}>{payload.name}</BasePopover.Title>
            <BasePopover.Description className={descriptionStyles}>{payload.email}</BasePopover.Description>
          </BasePopover.Viewport>
        </BasePopover.Popup>
      )}
    </BasePopover.Root>
  </div>
);

// One popover for many triggers: triggers pass a `payload`, the popover's children get it
export const DetachedTriggers: Story = {
  render: () => <HandleDemo />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Ada Lovelace" }));
    await screen.findByText("ada@example.com");
    await expect(contactPopover.isOpen).toBe(true);
    await userEvent.keyboard("{Escape}");
    await closePopover("Ada Lovelace");
    await expect(contactPopover.isOpen).toBe(false);

    // `open(triggerId)` opens it on that trigger, `close()` closes it
    await userEvent.click(canvas.getByRole("button", { name: "Show from code" }));
    await screen.findByText("alan@example.com");
    await expect(canvas.getByRole("button", { name: "Alan Turing" })).toHaveAttribute("data-popup-open");
    contactPopover.close();
    await closePopover("Alan Turing");
  },
};
