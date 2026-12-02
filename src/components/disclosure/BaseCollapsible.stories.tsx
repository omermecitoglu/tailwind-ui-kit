import { cn } from "cn";
import { useState } from "react";
import { expect, fn, waitFor } from "storybook/test";
import * as BaseCollapsible from "./BaseCollapsible";
import type { Meta, StoryObj } from "@storybook/react-vite";

// A neutral, Bootstrap-like look, the way an app themes the collapsible in its own wrapper
const rootStyles = "w-96 text-neutral-900";
const triggerStyles = cn(
  "rounded-md bg-blue-600 px-3 py-1.5 text-white hover:bg-blue-700",
  "data-disabled:opacity-50 data-disabled:hover:bg-blue-600",
  "focus-visible:outline-blue-500",
);
const cardStyles = "mt-2 rounded-md border border-neutral-300 bg-white p-4 text-sm";

const Chevron = () => (
  <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="m4 6 4 4 4-4" />
  </svg>
);

const meta = {
  title: "Disclosure/BaseCollapsible",
  component: BaseCollapsible.Root,
  args: {
    className: rootStyles,
    onOpenChange: fn(),
  },
  render: args => (
    <BaseCollapsible.Root {...args}>
      <BaseCollapsible.Trigger className={triggerStyles} icon={<Chevron />} iconClassName="in-data-panel-open:rotate-180">
        Recovery keys
      </BaseCollapsible.Trigger>
      <BaseCollapsible.Panel>
        <div className={cardStyles}>alien-bean-pasta</div>
      </BaseCollapsible.Panel>
    </BaseCollapsible.Root>
  ),
} satisfies Meta<typeof BaseCollapsible.Root>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Recovery keys" });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await expect(canvas.queryByText("alien-bean-pasta")).not.toBeInTheDocument();

    await userEvent.click(trigger);
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    await expect(trigger).toHaveAttribute("data-panel-open");
    await expect(trigger.parentElement).toHaveAttribute("data-open");
    await expect(canvas.getByText("alien-bean-pasta")).toBeVisible();
    // `onOpenChange` gets the new state and the DOM event, not Base UI's event details (#55)
    await expect(args.onOpenChange).toHaveBeenCalledWith(true, expect.any(Event));

    await userEvent.click(trigger);
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(false, expect.any(Event));
    await waitFor(() => expect(canvas.queryByText("alien-bean-pasta")).not.toBeInTheDocument());
  },
};

// The panel animates its height through the transition it shares with Accordion
export const Transition: Story = {
  args: {
    defaultOpen: true,
  },
  play: async ({ canvas }) => {
    const panel = canvas.getByText("alien-bean-pasta").parentElement!;
    await expect(panel).toHaveAttribute("data-open");
    await expect(panel).toHaveClass("h-(--disclosure-panel-height)", "overflow-hidden", "transition-[height]");
    await expect(panel).toHaveClass("[--disclosure-panel-height:var(--collapsible-panel-height)]");
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
  },
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Recovery keys" });
    await expect(trigger).toHaveAttribute("data-disabled");
    await userEvent.click(trigger);
    await expect(args.onOpenChange).not.toHaveBeenCalled();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
  },
};

const ControlledDemo = () => {
  const [open, setOpen] = useState(true);
  return (
    <>
      <span data-testid="open">{String(open)}</span>
      <BaseCollapsible.Root open={open} onOpenChange={setOpen} className={rootStyles}>
        <BaseCollapsible.Trigger className={triggerStyles}>Recovery keys</BaseCollapsible.Trigger>
        <BaseCollapsible.Panel>
          <div className={cardStyles}>alien-bean-pasta</div>
        </BaseCollapsible.Panel>
      </BaseCollapsible.Root>
    </>
  );
};

export const Controlled: Story = {
  render: () => <ControlledDemo />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByText("alien-bean-pasta")).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Recovery keys" }));
    await expect(canvas.getByTestId("open")).toHaveTextContent("false");
  },
};

// The state reaches `render` functions
export const RenderTrigger: Story = {
  render: args => (
    <BaseCollapsible.Root {...args}>
      <BaseCollapsible.Trigger
        className={triggerStyles}
        render={(props, state) => <button {...props}>{state.open ? "Hide details" : "Show details"}</button>}
      />
      <BaseCollapsible.Panel>
        <div className={cardStyles}>Details</div>
      </BaseCollapsible.Panel>
    </BaseCollapsible.Root>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Show details" }));
    await expect(canvas.getByRole("button", { name: "Hide details" })).toBeInTheDocument();
  },
};

// A closed panel stays in the DOM, hidden, so the browser's page search can find and open it
export const HiddenUntilFound: Story = {
  render: args => (
    <BaseCollapsible.Root {...args}>
      <BaseCollapsible.Trigger className={triggerStyles}>Recovery keys</BaseCollapsible.Trigger>
      <BaseCollapsible.Panel hiddenUntilFound>
        <div className={cardStyles}>alien-bean-pasta</div>
      </BaseCollapsible.Panel>
    </BaseCollapsible.Root>
  ),
  play: async ({ canvas }) => {
    const content = canvas.getByText("alien-bean-pasta");
    await expect(content).not.toBeVisible();
    await expect(content.parentElement).toHaveAttribute("hidden", "until-found");
  },
};
