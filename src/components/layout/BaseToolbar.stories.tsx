import { expect, fn, userEvent, within } from "storybook/test";
import * as BaseToolbar from "./BaseToolbar";
import type { Meta, StoryObj } from "@storybook/react-vite";
import type { ComponentProps } from "react";

// A neutral, Bootstrap-like look, the way an app themes the toolbar in its own wrapper
const rootStyles = "rounded border border-neutral-300 bg-neutral-50 p-1";
const buttonStyles = [
  "bg-transparent text-neutral-800 hover:bg-neutral-200",
  "focus-visible:outline-blue-500",
  "data-disabled:text-neutral-400 data-disabled:hover:bg-transparent",
].join(" ");
const linkStyles = "px-2 text-sm text-blue-600 underline focus-visible:outline-blue-500";
const inputStyles = "w-32 border border-neutral-300 bg-white focus-visible:outline-blue-500";
const separatorStyles = "mx-1 bg-neutral-300";

const meta = {
  title: "Layout/BaseToolbar",
  component: BaseToolbar.Root,
  args: {
    "className": rootStyles,
    "aria-label": "Formatting",
  },
  render: args => (
    <BaseToolbar.Root {...args}>
      <BaseToolbar.Group aria-label="Alignment">
        <BaseToolbar.Button size="sm" className={buttonStyles}>Left</BaseToolbar.Button>
        <BaseToolbar.Button size="sm" className={buttonStyles}>Center</BaseToolbar.Button>
        <BaseToolbar.Button size="sm" className={buttonStyles} disabled>Right</BaseToolbar.Button>
      </BaseToolbar.Group>
      <BaseToolbar.Separator className={separatorStyles} />
      <BaseToolbar.Input size="sm" className={inputStyles} aria-label="Font size" defaultValue="14" />
      <BaseToolbar.Separator className={separatorStyles} />
      <BaseToolbar.Link href="#help" className={linkStyles}>Help</BaseToolbar.Link>
    </BaseToolbar.Root>
  ),
} satisfies Meta<typeof BaseToolbar.Root>;

export default meta;

type Story = StoryObj<typeof meta>;

// One tab stop; the arrow keys move through the items, disabled ones included, and loop at the ends
export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const toolbar = canvas.getByRole("toolbar", { name: "Formatting" });
    await expect(toolbar).toHaveAttribute("data-orientation", "horizontal");
    const left = canvas.getByRole("button", { name: "Left" });
    const center = canvas.getByRole("button", { name: "Center" });
    const right = canvas.getByRole("button", { name: "Right" });
    const input = canvas.getByRole("textbox", { name: "Font size" });
    const link = canvas.getByRole("link", { name: "Help" });

    await userEvent.tab();
    await expect(left).toHaveFocus();
    await userEvent.keyboard("{ArrowRight}");
    await expect(center).toHaveFocus();
    await userEvent.keyboard("{ArrowRight}");
    await expect(right).toHaveFocus();
    await expect(right).toHaveAttribute("data-disabled");
    await expect(right).toHaveAttribute("aria-disabled", "true");
    await userEvent.keyboard("{ArrowRight}");
    await expect(input).toHaveFocus();
    // The arrow keys move the caret; they leave the input from its end
    await userEvent.keyboard("{ArrowRight}");
    await expect(input).toHaveFocus();
    await userEvent.keyboard("{End}{ArrowRight}");
    await expect(link).toHaveFocus();
    await userEvent.keyboard("{ArrowRight}");
    await expect(left).toHaveFocus();

    await userEvent.tab();
    await expect(toolbar).not.toContainElement(document.activeElement as HTMLElement);
  },
};

// Separators default to the opposite orientation of the toolbar
export const Separators: Story = {
  play: async ({ canvasElement }) => {
    const separators = within(canvasElement).getAllByRole("separator");
    for (const separator of separators) {
      await expect(separator).toHaveAttribute("aria-orientation", "vertical");
      await expect(separator.getBoundingClientRect().width).toBe(1);
      await expect(separator.getBoundingClientRect().height).toBeGreaterThan(1);
    }
  },
};

// A vertical toolbar stacks its items, moves with the up and down arrows and gets horizontal separators
export const Vertical: Story = {
  args: { orientation: "vertical", className: `${rootStyles} w-40` },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("toolbar")).toHaveAttribute("aria-orientation", "vertical");
    const left = canvas.getByRole("button", { name: "Left" });
    const center = canvas.getByRole("button", { name: "Center" });
    await expect(center.getBoundingClientRect().top).toBeGreaterThan(left.getBoundingClientRect().top);
    for (const separator of canvas.getAllByRole("separator")) {
      await expect(separator).toHaveAttribute("aria-orientation", "horizontal");
      await expect(separator.getBoundingClientRect().height).toBe(1);
    }

    await userEvent.tab();
    await expect(left).toHaveFocus();
    await userEvent.keyboard("{ArrowDown}");
    await expect(center).toHaveFocus();
  },
};

const onBold = fn();
const onItalic = fn();

// Clicks reach enabled buttons only; a disabled one stays focusable but never fires
export const Clicks: Story = {
  render: args => (
    <BaseToolbar.Root {...args}>
      <BaseToolbar.Button size="sm" className={buttonStyles} onClick={onBold}>Bold</BaseToolbar.Button>
      <BaseToolbar.Button size="sm" className={buttonStyles} onClick={onItalic} disabled>Italic</BaseToolbar.Button>
    </BaseToolbar.Root>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    onBold.mockClear();
    onItalic.mockClear();
    await userEvent.click(canvas.getByRole("button", { name: "Bold" }));
    await expect(onBold).toHaveBeenCalledOnce();
    await userEvent.click(canvas.getByRole("button", { name: "Italic" }));
    await userEvent.keyboard("{Enter}");
    await expect(onItalic).not.toHaveBeenCalled();
  },
};

// A disabled group disables its items, which stay reachable with the keyboard
export const DisabledGroup: Story = {
  render: args => (
    <BaseToolbar.Root {...args}>
      <BaseToolbar.Button size="sm" className={buttonStyles}>Undo</BaseToolbar.Button>
      <BaseToolbar.Group disabled>
        <BaseToolbar.Button size="sm" className={buttonStyles}>Cut</BaseToolbar.Button>
        <BaseToolbar.Button size="sm" className={buttonStyles}>Copy</BaseToolbar.Button>
      </BaseToolbar.Group>
    </BaseToolbar.Root>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const cut = canvas.getByRole("button", { name: "Cut" });
    await expect(cut).toHaveAttribute("data-disabled");
    await expect(canvas.getByRole("button", { name: "Copy" })).toHaveAttribute("data-disabled");
    await expect(canvas.getByRole("button", { name: "Undo" })).not.toHaveAttribute("data-disabled");
    await userEvent.tab();
    await userEvent.keyboard("{ArrowRight}");
    await expect(cut).toHaveFocus();
  },
};

// Pending buttons from `BaseButton` work inside a toolbar
export const Pending: Story = {
  render: args => (
    <BaseToolbar.Root {...args}>
      <BaseToolbar.Button size="sm" className={buttonStyles} pending spinner={<span>…</span>}>Save</BaseToolbar.Button>
      <BaseToolbar.Button size="sm" className={buttonStyles} iconOnly aria-label="Close">×</BaseToolbar.Button>
    </BaseToolbar.Root>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const save = canvas.getByRole("button", { name: /Save/ });
    await expect(save).toHaveAttribute("data-pending");
    await expect(save).toHaveAttribute("aria-busy", "true");
    await expect(canvas.getByRole("button", { name: "Close" })).toHaveAttribute("data-icon-only");
    await userEvent.tab();
    await expect(save).toHaveFocus();
  },
};

const RouterLink = ({ to, children, ...props }: ComponentProps<"a"> & { to: string }) => (
  <a {...props} href={to} data-router-link="">{children}</a>
);

// `render` swaps the link's `<a>`, e.g. for a router link
export const RouterLinks: Story = {
  render: args => (
    <BaseToolbar.Root {...args}>
      <BaseToolbar.Button size="sm" className={buttonStyles}>Edit</BaseToolbar.Button>
      <BaseToolbar.Link className={linkStyles} render={<RouterLink to="#docs" />}>Docs</BaseToolbar.Link>
    </BaseToolbar.Root>
  ),
  play: async ({ canvasElement }) => {
    const link = within(canvasElement).getByRole("link", { name: "Docs" });
    await expect(link).toHaveAttribute("data-router-link");
    await expect(link).toHaveAttribute("href", "#docs");
    await userEvent.tab();
    await userEvent.keyboard("{ArrowRight}");
    await expect(link).toHaveFocus();
  },
};
