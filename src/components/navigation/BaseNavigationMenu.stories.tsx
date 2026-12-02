import { cn } from "cn";
import { type ComponentProps } from "react";
import { expect, fn, screen, waitFor } from "storybook/test";
import * as BaseNavigationMenu from "./BaseNavigationMenu";
import type { Meta, StoryObj } from "@storybook/react-vite";

// A neutral, Bootstrap-like look, the way an app themes the navigation menu in its own wrapper
const rootStyles = "rounded-md border border-neutral-200 bg-neutral-50 p-1 text-sm text-neutral-900";
const listStyles = "gap-1";
const triggerStyles = cn(
  "rounded px-3 py-2 hover:bg-neutral-200 focus-visible:outline-neutral-500",
  "data-popup-open:bg-neutral-200",
);
const linkStyles = "block rounded px-3 py-2 hover:bg-neutral-200 focus-visible:outline-neutral-500 data-active:font-semibold";
const iconStyles = "data-popup-open:rotate-180";
const popupStyles = "rounded-md border border-neutral-200 bg-white text-neutral-900 shadow-lg";
const contentStyles = "p-2";
const arrowStyles = "size-2 rotate-45 border-t border-l border-neutral-200 bg-white data-[side=bottom]:-top-1";

const Chevron = () => (
  <svg viewBox="0 0 10 10" className="size-2.5" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M1 3.5 5 7.5 9 3.5" />
  </svg>
);

// A stand-in for a router's link component (e.g. Next.js `Link`)
const RouterLink = ({ to, children, ...props }: ComponentProps<"a"> & { to: string }) => (
  <a {...props} href={to} data-router-link="">{children}</a>
);

const ContentLink = ({ title, description, ...props }: ComponentProps<typeof BaseNavigationMenu.Link> & {
  title: string,
  description: string,
}) => (
  <li>
    <BaseNavigationMenu.Link {...props} className={cn(linkStyles, "w-56")}>
      <span className="block font-medium">{title}</span>
      <span className="block text-xs text-neutral-500">{description}</span>
    </BaseNavigationMenu.Link>
  </li>
);

const findContent = (text: string) => screen.findByText(text);

const meta = {
  title: "Navigation/BaseNavigationMenu",
  component: BaseNavigationMenu.Root,
  args: {
    onValueChange: fn(),
  },
  render: args => (
    <div className="h-80">
      <BaseNavigationMenu.Root {...args} className={rootStyles}>
        <BaseNavigationMenu.List className={listStyles}>
          <BaseNavigationMenu.Item value="overview">
            <BaseNavigationMenu.Trigger className={triggerStyles}>
              Overview
              <BaseNavigationMenu.Icon className={iconStyles}><Chevron /></BaseNavigationMenu.Icon>
            </BaseNavigationMenu.Trigger>
            <BaseNavigationMenu.Content className={contentStyles}>
              <ul>
                <ContentLink href="#quick-start" title="Quick start" description="Install the kit and use it." />
                <ContentLink href="#theming" title="Theming" description="Give the components your look." />
              </ul>
            </BaseNavigationMenu.Content>
          </BaseNavigationMenu.Item>
          <BaseNavigationMenu.Item value="handbook">
            <BaseNavigationMenu.Trigger className={triggerStyles}>
              Handbook
              <BaseNavigationMenu.Icon className={iconStyles}><Chevron /></BaseNavigationMenu.Icon>
            </BaseNavigationMenu.Trigger>
            <BaseNavigationMenu.Content className={contentStyles}>
              <ul className="grid grid-cols-2">
                <ContentLink href="#forms" title="Forms" description="Server actions and fields." />
                <ContentLink href="#overlays" title="Overlays" description="Popovers, tooltips, menus." />
              </ul>
            </BaseNavigationMenu.Content>
          </BaseNavigationMenu.Item>
          <BaseNavigationMenu.Item>
            <BaseNavigationMenu.Link className={linkStyles} href="#github">GitHub</BaseNavigationMenu.Link>
          </BaseNavigationMenu.Item>
        </BaseNavigationMenu.List>
        <BaseNavigationMenu.Popup className={popupStyles} sideOffset={8}>
          <BaseNavigationMenu.Arrow className={arrowStyles} />
          <BaseNavigationMenu.Viewport />
        </BaseNavigationMenu.Popup>
      </BaseNavigationMenu.Root>
    </div>
  ),
} satisfies Meta<typeof BaseNavigationMenu.Root>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Overview" });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");

    await userEvent.click(trigger);
    const content = await findContent("Quick start");
    // The popup fades in from `opacity: 0`, so visibility is only reached after the transition
    await waitFor(() => expect(content).toBeVisible());
    await expect(trigger).toHaveAttribute("data-popup-open");
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    await expect(screen.getByRole("link", { name: /Theming/ })).toHaveAttribute("href", "#theming");
    // `onValueChange` gets the DOM event, not Base UI's event details (#55)
    await expect(args.onValueChange).toHaveBeenCalledWith("overview", expect.any(Event));

    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByText("Quick start")).not.toBeInTheDocument());
    await expect(trigger).not.toHaveAttribute("data-popup-open");
    await expect(args.onValueChange).toHaveBeenLastCalledWith(null, expect.any(Event));
  },
};

// Hovering another trigger swaps the content, which slides in from that trigger's side
export const SwitchingItems: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Overview" }));
    await findContent("Quick start");

    await userEvent.hover(canvas.getByRole("button", { name: "Handbook" }));
    await findContent("Forms");
    // The old content lingers during its exit transition
    await waitFor(() => expect(screen.queryByText("Quick start")).not.toBeInTheDocument());
    await expect(screen.getByText("Forms").closest("[data-activation-direction]"))
      .toHaveAttribute("data-activation-direction", "right");
    await expect(canvas.getByRole("button", { name: "Handbook" })).toHaveAttribute("data-popup-open");
    await expect(canvas.getByRole("button", { name: "Overview" })).not.toHaveAttribute("data-popup-open");
  },
};

// Triggers open with the keyboard, and Escape returns focus to the trigger
export const Keyboard: Story = {
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Overview" });
    await userEvent.tab();
    await expect(trigger).toHaveFocus();

    await userEvent.keyboard("{Enter}");
    await findContent("Quick start");
    await expect(trigger).toHaveAttribute("data-popup-open");

    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByText("Quick start")).not.toBeInTheDocument());
    await expect(trigger).toHaveFocus();
  },
};

// `defaultValue` opens an item's content at first
export const DefaultOpen: Story = {
  args: {
    defaultValue: "handbook",
  },
  play: async ({ canvas }) => {
    await findContent("Forms");
    await expect(canvas.getByRole("button", { name: "Handbook" })).toHaveAttribute("data-popup-open");
  },
};

// The icon renders no glyph of its own: without children it stays empty
export const IconWithoutChildren: Story = {
  render: () => (
    <BaseNavigationMenu.Root className={rootStyles}>
      <BaseNavigationMenu.List className={listStyles}>
        <BaseNavigationMenu.Item>
          <BaseNavigationMenu.Trigger className={triggerStyles}>
            Products
            <BaseNavigationMenu.Icon data-testid="icon" />
          </BaseNavigationMenu.Trigger>
          <BaseNavigationMenu.Content className={contentStyles}>All products</BaseNavigationMenu.Content>
        </BaseNavigationMenu.Item>
      </BaseNavigationMenu.List>
    </BaseNavigationMenu.Root>
  ),
  play: async ({ canvas }) => {
    const icon = canvas.getByTestId("icon");
    await expect(icon).toBeEmptyDOMElement();
    await expect(icon).toHaveAttribute("aria-hidden", "true");
  },
};

// `render` puts your router's link in the menu, and `active` marks the current page
export const RouterLinks: Story = {
  render: () => (
    <BaseNavigationMenu.Root className={rootStyles}>
      <BaseNavigationMenu.List className={listStyles}>
        <BaseNavigationMenu.Item>
          <BaseNavigationMenu.Link className={linkStyles} render={<RouterLink to="#home" />} active>
            Home
          </BaseNavigationMenu.Link>
        </BaseNavigationMenu.Item>
        <BaseNavigationMenu.Item>
          <BaseNavigationMenu.Link className={linkStyles} render={<RouterLink to="#blog" />}>Blog</BaseNavigationMenu.Link>
        </BaseNavigationMenu.Item>
      </BaseNavigationMenu.List>
    </BaseNavigationMenu.Root>
  ),
  play: async ({ canvas }) => {
    const home = canvas.getByRole("link", { name: "Home" });
    await expect(home).toHaveAttribute("href", "#home");
    await expect(home).toHaveAttribute("data-router-link");
    await expect(home).toHaveAttribute("aria-current", "page");
    await expect(home).toHaveAttribute("data-active");
    await expect(canvas.getByRole("link", { name: "Blog" })).not.toHaveAttribute("data-active");
    // Links aren't clicked: the test page has `<base target="_parent">`, so following one closes the test runner
  },
};

// `backdrop` adds a full-screen layer behind the popup, here a dimmed page
export const Backdrop: Story = {
  render: args => (
    <div className="h-80">
      <BaseNavigationMenu.Root {...args} className={rootStyles}>
        <BaseNavigationMenu.List className={listStyles}>
          <BaseNavigationMenu.Item>
            <BaseNavigationMenu.Trigger className={triggerStyles}>Products</BaseNavigationMenu.Trigger>
            <BaseNavigationMenu.Content className={contentStyles}>
              <ul>
                <ContentLink href="#kit" title="UI kit" description="Colorless React components." />
              </ul>
            </BaseNavigationMenu.Content>
          </BaseNavigationMenu.Item>
        </BaseNavigationMenu.List>
        <BaseNavigationMenu.Popup
          className={popupStyles}
          sideOffset={8}
          backdrop
          renderBackdrop={<div data-testid="backdrop" className="bg-black/20" />}
        >
          <BaseNavigationMenu.Viewport />
        </BaseNavigationMenu.Popup>
      </BaseNavigationMenu.Root>
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Products" }));
    await findContent("UI kit");
    const backdrop = screen.getByTestId("backdrop");
    await expect(backdrop).toHaveClass("fixed", "inset-0", "bg-black/20");
    await expect(backdrop).toHaveAttribute("data-open");
  },
};
