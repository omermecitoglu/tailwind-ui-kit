import { cn } from "cn";
import { useState } from "react";
import { expect, fn, waitFor } from "storybook/test";
import * as BaseAccordion from "./BaseAccordion";
import type { Meta, StoryObj } from "@storybook/react-vite";

// A neutral, Bootstrap-like look, the way an app themes the accordion in its own wrapper
const rootStyles = "w-96 overflow-hidden rounded-md border border-neutral-300 bg-white text-neutral-900";
const itemStyles = "border-b border-neutral-300 last:border-b-0";
const triggerStyles = cn(
  "px-5 py-4 hover:bg-neutral-50 data-disabled:opacity-50",
  "data-panel-open:bg-blue-50 data-panel-open:text-blue-800",
  "focus-visible:outline-blue-500 focus-visible:-outline-offset-2",
);

const Chevron = () => (
  <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="m4 6 4 4 4-4" />
  </svg>
);

const sections = [
  { value: "first", title: "First item", body: "The first item's content." },
  { value: "second", title: "Second item", body: "The second item's content." },
  { value: "third", title: "Third item", body: "The third item's content." },
];

const Items = ({ disabled }: { disabled?: string }) => sections.map(section => (
  <BaseAccordion.Item key={section.value} value={section.value} disabled={section.value === disabled} className={itemStyles}>
    <BaseAccordion.Trigger className={triggerStyles} icon={<Chevron />} iconClassName="in-data-panel-open:rotate-180">
      {section.title}
    </BaseAccordion.Trigger>
    <BaseAccordion.Panel>
      <div className="px-5 py-4 text-sm">{section.body}</div>
    </BaseAccordion.Panel>
  </BaseAccordion.Item>
));

const meta = {
  title: "Disclosure/BaseAccordion",
  component: BaseAccordion.Root,
  args: {
    className: rootStyles,
    onValueChange: fn(),
  },
  render: args => (
    <BaseAccordion.Root {...args}>
      <Items />
    </BaseAccordion.Root>
  ),
} satisfies Meta<typeof BaseAccordion.Root>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "First item" });
    await expect(trigger.parentElement?.tagName).toBe("H3");
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await expect(canvas.queryByText("The first item's content.")).not.toBeInTheDocument();

    await userEvent.click(trigger);
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    await expect(trigger).toHaveAttribute("data-panel-open");
    await expect(trigger.closest("h3")?.parentElement).toHaveAttribute("data-open");
    await expect(canvas.getByText("The first item's content.")).toBeVisible();
    // `onValueChange` gets the open values and the DOM event, not Base UI's event details (#55)
    await expect(args.onValueChange).toHaveBeenCalledWith(["first"], expect.any(Event));

    // Only one item is open at a time by default
    await userEvent.click(canvas.getByRole("button", { name: "Second item" }));
    await expect(args.onValueChange).toHaveBeenLastCalledWith(["second"], expect.any(Event));
    await waitFor(() => expect(canvas.queryByText("The first item's content.")).not.toBeInTheDocument());
  },
};

// The panel animates its height through the transition it shares with Collapsible
export const Transition: Story = {
  args: {
    defaultValue: ["first"],
  },
  play: async ({ canvas }) => {
    const panel = canvas.getByText("The first item's content.").parentElement!;
    await expect(panel).toHaveClass("h-(--disclosure-panel-height)", "overflow-hidden", "transition-[height]");
    await expect(panel).toHaveClass("[--disclosure-panel-height:var(--accordion-panel-height)]");
  },
};

export const Multiple: Story = {
  args: {
    multiple: true,
  },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "First item" }));
    await userEvent.click(canvas.getByRole("button", { name: "Second item" }));
    await expect(args.onValueChange).toHaveBeenLastCalledWith(["first", "second"], expect.any(Event));
    await expect(canvas.getByText("The first item's content.")).toBeVisible();
    await expect(canvas.getByText("The second item's content.")).toBeVisible();
  },
};

export const DisabledItem: Story = {
  render: args => (
    <BaseAccordion.Root {...args}>
      <Items disabled="second" />
    </BaseAccordion.Root>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Second item" });
    await expect(trigger).toHaveAttribute("data-disabled");
    await expect(trigger).toHaveStyle({ cursor: "default" });
    await expect(canvas.getByRole("button", { name: "First item" })).toHaveStyle({ cursor: "pointer" });
    await userEvent.click(trigger);
    await expect(args.onValueChange).not.toHaveBeenCalled();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
  },
};

const ControlledDemo = () => {
  const [value, setValue] = useState<string[]>(["third"]);
  return (
    <>
      <span data-testid="value">{value.join(",")}</span>
      <BaseAccordion.Root value={value} onValueChange={setValue} className={rootStyles}>
        <Items />
      </BaseAccordion.Root>
    </>
  );
};

export const Controlled: Story = {
  render: () => <ControlledDemo />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByText("The third item's content.")).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "First item" }));
    await expect(canvas.getByTestId("value")).toHaveTextContent("first");
  },
};

// `renderHeader` changes the heading level, and the item's state reaches `render` functions
export const RenderHeader: Story = {
  render: args => (
    <BaseAccordion.Root {...args}>
      <BaseAccordion.Item value="only" className={itemStyles}>
        <BaseAccordion.Trigger
          className={triggerStyles}
          headerClassName="text-lg"
          renderHeader={(props, state) => <h2 {...props} data-state={state.open ? "open" : "closed"}>{props.children}</h2>}
        >
          Heading level 2
        </BaseAccordion.Trigger>
        <BaseAccordion.Panel>
          <div className="px-5 py-4 text-sm">Content</div>
        </BaseAccordion.Panel>
      </BaseAccordion.Item>
    </BaseAccordion.Root>
  ),
  play: async ({ canvas, userEvent }) => {
    const heading = canvas.getByRole("heading", { level: 2, name: "Heading level 2" });
    await expect(heading).toHaveClass("text-lg");
    await expect(heading).toHaveAttribute("data-state", "closed");
    await userEvent.click(canvas.getByRole("button", { name: "Heading level 2" }));
    await expect(heading).toHaveAttribute("data-state", "open");
  },
};

const onItemOpenChange = fn();

// `onOpenChange` on an item gets its new state and the DOM event
export const ItemOpenChange: Story = {
  render: args => (
    <BaseAccordion.Root {...args}>
      <BaseAccordion.Item onOpenChange={onItemOpenChange} className={itemStyles}>
        <BaseAccordion.Trigger className={triggerStyles}>Item</BaseAccordion.Trigger>
        <BaseAccordion.Panel>
          <div className="px-5 py-4 text-sm">Content</div>
        </BaseAccordion.Panel>
      </BaseAccordion.Item>
    </BaseAccordion.Root>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Item" }));
    await expect(onItemOpenChange).toHaveBeenCalledWith(true, expect.any(Event));
  },
};

// Closed panels stay in the DOM, hidden, so the browser's page search can find and open them
export const HiddenUntilFound: Story = {
  args: {
    hiddenUntilFound: true,
  },
  play: async ({ canvas }) => {
    const content = canvas.getByText("The first item's content.");
    await expect(content).not.toBeVisible();
    await expect(content.parentElement).toHaveAttribute("hidden", "until-found");
  },
};
