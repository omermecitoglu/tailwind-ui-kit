import { cn } from "cn";
import { useState } from "react";
import { expect, fn, waitFor } from "storybook/test";
import * as BaseTabs from "./BaseTabs";
import type { Meta, StoryObj } from "@storybook/react-vite";

// A neutral, Bootstrap-like look ("nav-tabs"), the way an app themes the tabs in its own wrapper
const listStyles = "border-b border-neutral-300";
const tabStyles = cn(
  "-mb-px rounded-t-md border border-transparent px-4 py-2 text-blue-600",
  "hover:border-neutral-200 hover:text-blue-800",
  "data-active:border-neutral-300 data-active:border-b-white data-active:bg-white data-active:text-neutral-900",
  "data-disabled:text-neutral-400 data-disabled:hover:border-transparent",
  "focus-visible:outline-blue-500",
);
const panelStyles = "p-4 text-sm text-neutral-900 focus-visible:outline-blue-500";

// Bootstrap's "nav-pills", drawn by the indicator moving behind the active tab
const pillListStyles = "gap-1";
const pillTabStyles = cn(
  "rounded-md px-4 py-2 text-blue-600 transition-colors",
  "data-active:text-white data-disabled:text-neutral-400",
  "focus-visible:outline-blue-500",
);
const pillIndicatorStyles = "rounded-md bg-blue-600";

const sections = [
  { value: "overview", title: "Overview", body: "The overview panel." },
  { value: "details", title: "Details", body: "The details panel." },
  { value: "reviews", title: "Reviews", body: "The reviews panel." },
];

const Tabs = ({ disabled }: { disabled?: string }) => sections.map(section => (
  <BaseTabs.Tab key={section.value} value={section.value} disabled={section.value === disabled} className={tabStyles}>
    {section.title}
  </BaseTabs.Tab>
));

const Panels = () => sections.map(section => (
  <BaseTabs.Panel key={section.value} value={section.value} className={panelStyles}>
    {section.body}
  </BaseTabs.Panel>
));

const meta = {
  title: "Navigation/BaseTabs",
  component: BaseTabs.Root,
  args: {
    className: "w-96",
    onValueChange: fn(),
  },
  render: args => (
    <BaseTabs.Root {...args}>
      <BaseTabs.List className={listStyles}>
        <Tabs />
      </BaseTabs.List>
      <Panels />
    </BaseTabs.Root>
  ),
} satisfies Meta<typeof BaseTabs.Root>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    defaultValue: "overview",
  },
  play: async ({ args, canvas, userEvent }) => {
    const overview = canvas.getByRole("tab", { name: "Overview" });
    const details = canvas.getByRole("tab", { name: "Details" });
    await expect(canvas.getByRole("tablist")).toHaveAttribute("data-orientation", "horizontal");
    await expect(overview).toHaveAttribute("aria-selected", "true");
    await expect(overview).toHaveAttribute("data-active");
    await expect(canvas.getByRole("tabpanel")).toHaveTextContent("The overview panel.");
    await expect(canvas.queryByText("The details panel.")).not.toBeInTheDocument();

    await userEvent.click(details);
    await expect(details).toHaveAttribute("aria-selected", "true");
    await expect(overview).not.toHaveAttribute("data-active");
    // The previous panel stays mounted until its ending transition is over
    const panel = canvas.getByText("The details panel.");
    await expect(panel).toHaveAttribute("role", "tabpanel");
    await expect(panel).toBeVisible();
    await waitFor(() => expect(canvas.queryByText("The overview panel.")).not.toBeInTheDocument());
    await expect(panel).toHaveAttribute("aria-labelledby", details.id);
    // `onValueChange` gets the value and the DOM event, not Base UI's event details (#55)
    await expect(args.onValueChange).toHaveBeenCalledWith("details", expect.any(Event));
    // The newly active tab is to the right of the previous one
    await expect(details).toHaveAttribute("data-activation-direction", "right");
  },
};

// Without `defaultValue`, the first enabled tab is picked: `onValueChange` gets it with no event
export const AutomaticSelection: Story = {
  render: args => (
    <BaseTabs.Root {...args}>
      <BaseTabs.List className={listStyles}>
        <Tabs disabled="overview" />
      </BaseTabs.List>
      <Panels />
    </BaseTabs.Root>
  ),
  play: async ({ args, canvas }) => {
    await expect(canvas.getByRole("tab", { name: "Overview" })).toHaveAttribute("data-disabled");
    await waitFor(() => expect(canvas.getByRole("tab", { name: "Details" })).toHaveAttribute("aria-selected", "true"));
    await expect(args.onValueChange).toHaveBeenCalledWith("details", undefined);
  },
};

export const DisabledTab: Story = {
  args: {
    defaultValue: "overview",
  },
  render: args => (
    <BaseTabs.Root {...args}>
      <BaseTabs.List className={listStyles}>
        <Tabs disabled="details" />
      </BaseTabs.List>
      <Panels />
    </BaseTabs.Root>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const details = canvas.getByRole("tab", { name: "Details" });
    await expect(details).toHaveAttribute("data-disabled");
    await userEvent.click(details);
    await expect(details).toHaveAttribute("aria-selected", "false");
    await expect(args.onValueChange).not.toHaveBeenCalled();
  },
};

// Arrow keys move focus, and Enter activates the focused tab
export const Keyboard: Story = {
  args: {
    defaultValue: "overview",
  },
  play: async ({ args, canvas, userEvent }) => {
    const overview = canvas.getByRole("tab", { name: "Overview" });
    const details = canvas.getByRole("tab", { name: "Details" });
    overview.focus();
    await userEvent.keyboard("{ArrowRight}");
    await expect(details).toHaveFocus();
    await expect(details).toHaveAttribute("aria-selected", "false");
    await userEvent.keyboard("{Enter}");
    await expect(details).toHaveAttribute("aria-selected", "true");
    await expect(args.onValueChange).toHaveBeenCalledWith("details", expect.any(Event));
    // Focus loops from the last tab back to the first
    await userEvent.keyboard("{ArrowRight}{ArrowRight}");
    await expect(overview).toHaveFocus();
  },
};

export const ActivateOnFocus: Story = {
  args: {
    defaultValue: "overview",
  },
  render: args => (
    <BaseTabs.Root {...args}>
      <BaseTabs.List className={listStyles} activateOnFocus>
        <Tabs />
      </BaseTabs.List>
      <Panels />
    </BaseTabs.Root>
  ),
  play: async ({ canvas, userEvent }) => {
    canvas.getByRole("tab", { name: "Overview" }).focus();
    await userEvent.keyboard("{ArrowRight}");
    await expect(canvas.getByRole("tab", { name: "Details" })).toHaveAttribute("aria-selected", "true");
    await expect(canvas.getByText("The details panel.")).toBeVisible();
  },
};

// The indicator follows the active tab: here it is the pill behind it
export const Pills: Story = {
  args: {
    defaultValue: "overview",
  },
  render: args => (
    <BaseTabs.Root {...args}>
      <BaseTabs.List className={pillListStyles}>
        {sections.map(section => (
          <BaseTabs.Tab key={section.value} value={section.value} className={pillTabStyles}>{section.title}</BaseTabs.Tab>
        ))}
        <BaseTabs.Indicator className={pillIndicatorStyles} data-testid="indicator" />
      </BaseTabs.List>
      <Panels />
    </BaseTabs.Root>
  ),
  play: async ({ canvas, userEvent }) => {
    const indicator = canvas.getByTestId("indicator");
    await expect(indicator).toHaveClass("absolute", "-z-10", "w-(--active-tab-width)", "left-(--active-tab-left)");
    await expect(indicator).toHaveAttribute("role", "presentation");
    await waitFor(() => expect(indicator).not.toHaveAttribute("hidden"));

    const details = canvas.getByRole("tab", { name: "Details" });
    await userEvent.click(details);
    const list = canvas.getByRole("tablist");
    const left = details.getBoundingClientRect().left - list.getBoundingClientRect().left;
    await waitFor(() => expect(parseFloat(indicator.style.getPropertyValue("--active-tab-left"))).toBeCloseTo(left, 0));
    const width = parseFloat(indicator.style.getPropertyValue("--active-tab-width"));
    await expect(width).toBeCloseTo(details.getBoundingClientRect().width, 0);
  },
};

// An underline indicator: the class overrides its default top and height
export const Underline: Story = {
  args: {
    defaultValue: "overview",
  },
  render: args => (
    <BaseTabs.Root {...args}>
      <BaseTabs.List className="border-b border-neutral-300">
        {sections.map(section => (
          <BaseTabs.Tab
            key={section.value}
            value={section.value}
            className="px-4 py-2 text-neutral-600 data-active:text-blue-600 focus-visible:outline-blue-500"
          >
            {section.title}
          </BaseTabs.Tab>
        ))}
        <BaseTabs.Indicator className="top-auto -bottom-px h-0.5 bg-blue-600" data-testid="indicator" />
      </BaseTabs.List>
      <Panels />
    </BaseTabs.Root>
  ),
  play: async ({ canvas }) => {
    const indicator = canvas.getByTestId("indicator");
    await expect(indicator).toHaveClass("top-auto", "h-0.5");
    await expect(indicator).not.toHaveClass("top-(--active-tab-top)", "h-(--active-tab-height)");
  },
};

export const Vertical: Story = {
  args: {
    defaultValue: "overview",
    orientation: "vertical",
    className: "w-120",
  },
  render: args => (
    <BaseTabs.Root {...args}>
      <BaseTabs.List className="w-36 shrink-0 gap-1">
        {sections.map(section => (
          <BaseTabs.Tab key={section.value} value={section.value} className={cn(pillTabStyles, "justify-start")}>
            {section.title}
          </BaseTabs.Tab>
        ))}
        <BaseTabs.Indicator className={pillIndicatorStyles} />
      </BaseTabs.List>
      <Panels />
    </BaseTabs.Root>
  ),
  play: async ({ canvasElement, canvas, userEvent }) => {
    const root = canvasElement.querySelector("[data-orientation=vertical]")!;
    await expect(root).toHaveStyle({ display: "flex" });
    await expect(canvas.getByRole("tablist")).toHaveAttribute("aria-orientation", "vertical");
    await expect(canvas.getByRole("tablist")).toHaveStyle({ flexDirection: "column" });

    canvas.getByRole("tab", { name: "Overview" }).focus();
    await userEvent.keyboard("{ArrowDown}");
    await expect(canvas.getByRole("tab", { name: "Details" })).toHaveFocus();
  },
};

const ControlledDemo = () => {
  const [value, setValue] = useState<string | null>("reviews");
  return (
    <>
      <span data-testid="value">{value}</span>
      <BaseTabs.Root value={value} onValueChange={setValue} className="w-96">
        <BaseTabs.List className={listStyles}>
          <Tabs />
        </BaseTabs.List>
        <Panels />
      </BaseTabs.Root>
    </>
  );
};

export const Controlled: Story = {
  render: () => <ControlledDemo />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("tabpanel")).toHaveTextContent("The reviews panel.");
    await userEvent.click(canvas.getByRole("tab", { name: "Overview" }));
    await expect(canvas.getByTestId("value")).toHaveTextContent("overview");
    await expect(canvas.getByText("The overview panel.")).toBeVisible();
    await waitFor(() => expect(canvas.queryByText("The reviews panel.")).not.toBeInTheDocument());
  },
};

// Inactive panels stay in the DOM, hidden, and the tab's state reaches `render` functions
export const KeepMounted: Story = {
  args: {
    defaultValue: "overview",
  },
  render: args => (
    <BaseTabs.Root {...args}>
      <BaseTabs.List className={listStyles}>
        <BaseTabs.Tab
          value="overview"
          className={tabStyles}
          render={(props, state) => <button {...props} data-state={state.active ? "on" : "off"} />}
        >
          Overview
        </BaseTabs.Tab>
        <BaseTabs.Tab value="details" className={tabStyles}>Details</BaseTabs.Tab>
      </BaseTabs.List>
      <BaseTabs.Panel value="overview" className={panelStyles} keepMounted>The overview panel.</BaseTabs.Panel>
      <BaseTabs.Panel value="details" className={panelStyles} keepMounted>The details panel.</BaseTabs.Panel>
    </BaseTabs.Root>
  ),
  play: async ({ canvas, userEvent }) => {
    const overview = canvas.getByRole("tab", { name: "Overview" });
    const details = canvas.getByText("The details panel.");
    await expect(overview).toHaveAttribute("data-state", "on");
    await expect(details).toHaveAttribute("data-hidden");
    await expect(details).not.toBeVisible();

    await userEvent.click(canvas.getByRole("tab", { name: "Details" }));
    await expect(overview).toHaveAttribute("data-state", "off");
    await expect(details).toBeVisible();
    // The panel stays visible until its ending transition is over
    await waitFor(() => expect(canvas.getByText("The overview panel.")).not.toBeVisible());
  },
};
