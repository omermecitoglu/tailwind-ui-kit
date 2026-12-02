import { cn } from "cn";
import { useState } from "react";
import { expect, fireEvent, fn, screen, waitFor } from "storybook/test";
import * as BaseContextMenu from "./BaseContextMenu";
import type { Meta, StoryObj } from "@storybook/react-vite";

// A neutral, Bootstrap-like look, the way an app themes the menu in its own wrapper
const triggerStyles = cn(
  "flex h-40 w-72 items-center justify-center rounded-lg border border-dashed border-neutral-400",
  "text-sm text-neutral-600 select-none",
);
const popupStyles = "rounded-md border border-neutral-200 bg-white text-neutral-900 shadow-lg";
const itemStyles = "data-highlighted:bg-neutral-100";
const separatorStyles = "bg-neutral-200";
const groupLabelStyles = "text-neutral-500";

const Check = () => <span className="text-xs">✓</span>;
const Dot = () => <span className="size-1.5 rounded-full bg-current" />;
const Chevron = () => <span className="text-xs text-neutral-500">›</span>;

const openMenu = (trigger: HTMLElement) => {
  fireEvent.contextMenu(trigger, { clientX: 40, clientY: 40 });
};

const closeMenu = async () => {
  await waitFor(() => expect(screen.queryByRole("menu")).not.toBeInTheDocument());
};

const meta = {
  title: "Menu/BaseContextMenu",
  component: BaseContextMenu.Root,
  args: {
    onOpenChange: fn(),
  },
  render: args => (
    <BaseContextMenu.Root {...args}>
      <BaseContextMenu.Trigger className={triggerStyles}>Right click here</BaseContextMenu.Trigger>
      <BaseContextMenu.Popup className={popupStyles}>
        <BaseContextMenu.Item className={itemStyles}>Back</BaseContextMenu.Item>
        <BaseContextMenu.Item className={itemStyles}>Reload</BaseContextMenu.Item>
        <BaseContextMenu.Item className={itemStyles} disabled>Forward</BaseContextMenu.Item>
        <BaseContextMenu.Separator className={separatorStyles} />
        <BaseContextMenu.LinkItem className={itemStyles} href="#help">Help</BaseContextMenu.LinkItem>
      </BaseContextMenu.Popup>
    </BaseContextMenu.Root>
  ),
} satisfies Meta<typeof BaseContextMenu.Root>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ args, canvas, userEvent }) => {
    openMenu(canvas.getByText("Right click here"));
    const menu = await screen.findByRole("menu");
    await waitFor(() => expect(menu).toBeVisible());
    // `onOpenChange` gets the DOM event, not Base UI's event details (#55)
    await expect(args.onOpenChange).toHaveBeenCalledWith(true, expect.any(Event));
    await expect(screen.getByRole("menuitem", { name: "Forward" })).toHaveAttribute("data-disabled");
    await expect(screen.getByRole("menuitem", { name: "Help" })).toHaveAttribute("href", "#help");
    await expect(screen.getByRole("separator")).toBeInTheDocument();

    await userEvent.click(screen.getByRole("menuitem", { name: "Reload" }));
    await closeMenu();
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(false, expect.any(Event));
  },
};

export const EscapeKey: Story = {
  play: async ({ canvas, userEvent }) => {
    openMenu(canvas.getByText("Right click here"));
    await screen.findByRole("menu");
    await userEvent.keyboard("{Escape}");
    await closeMenu();
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
  },
  play: async ({ args, canvas }) => {
    openMenu(canvas.getByText("Right click here"));
    await expect(screen.queryByRole("menu")).not.toBeInTheDocument();
    await expect(args.onOpenChange).not.toHaveBeenCalled();
  },
};

const onItemClick = fn();

// `Item` takes `onClick`, and `closeOnClick={false}` keeps the menu open
export const ItemClick: Story = {
  render: args => (
    <BaseContextMenu.Root {...args}>
      <BaseContextMenu.Trigger className={triggerStyles}>Right click here</BaseContextMenu.Trigger>
      <BaseContextMenu.Popup className={popupStyles}>
        <BaseContextMenu.Item className={itemStyles} closeOnClick={false} onClick={onItemClick}>Zoom in</BaseContextMenu.Item>
      </BaseContextMenu.Popup>
    </BaseContextMenu.Root>
  ),
  play: async ({ canvas, userEvent }) => {
    onItemClick.mockClear();
    openMenu(canvas.getByText("Right click here"));
    await userEvent.click(await screen.findByRole("menuitem", { name: "Zoom in" }));
    await expect(onItemClick).toHaveBeenCalledTimes(1);
    await expect(screen.getByRole("menu")).toBeInTheDocument();
  },
};

const onShowGridChange = fn();
const onSortChange = fn();

const OptionsMenu = (args: Parameters<typeof BaseContextMenu.Root>[0]) => {
  const [sort, setSort] = useState("name");
  return (
    <BaseContextMenu.Root {...args}>
      <BaseContextMenu.Trigger className={triggerStyles}>Right click here</BaseContextMenu.Trigger>
      <BaseContextMenu.Popup className={popupStyles}>
        <BaseContextMenu.CheckboxItem
          className={itemStyles}
          indicator={<Check />}
          defaultChecked
          onCheckedChange={onShowGridChange}
        >
          Show grid
        </BaseContextMenu.CheckboxItem>
        <BaseContextMenu.Separator className={separatorStyles} />
        <BaseContextMenu.Group>
          <BaseContextMenu.GroupLabel className={groupLabelStyles}>Sort by</BaseContextMenu.GroupLabel>
          <BaseContextMenu.RadioGroup
            value={sort}
            onValueChange={(value: string, event) => {
              setSort(value);
              onSortChange(value, event);
            }}
          >
            <BaseContextMenu.RadioItem className={itemStyles} value="name" indicator={<Dot />}>Name</BaseContextMenu.RadioItem>
            <BaseContextMenu.RadioItem className={itemStyles} value="date" indicator={<Dot />}>Date</BaseContextMenu.RadioItem>
          </BaseContextMenu.RadioGroup>
        </BaseContextMenu.Group>
      </BaseContextMenu.Popup>
    </BaseContextMenu.Root>
  );
};

// Checkbox and radio items keep the menu open, and their labels line up whether the indicator shows or not
export const CheckboxAndRadioItems: Story = {
  render: args => <OptionsMenu {...args} />,
  play: async ({ canvas, userEvent }) => {
    onShowGridChange.mockClear();
    onSortChange.mockClear();
    openMenu(canvas.getByText("Right click here"));

    const showGrid = await screen.findByRole("menuitemcheckbox", { name: "Show grid" });
    await expect(showGrid).toHaveAttribute("aria-checked", "true");
    await userEvent.click(showGrid);
    await expect(showGrid).toHaveAttribute("aria-checked", "false");
    await expect(showGrid).toHaveAttribute("data-unchecked");
    await expect(onShowGridChange).toHaveBeenCalledWith(false, expect.any(Event));

    await expect(screen.getByRole("group", { name: "Sort by" })).toBeInTheDocument();
    const date = screen.getByRole("menuitemradio", { name: "Date" });
    await userEvent.click(date);
    await expect(date).toHaveAttribute("aria-checked", "true");
    await expect(screen.getByRole("menuitemradio", { name: "Name" })).toHaveAttribute("aria-checked", "false");
    await expect(onSortChange).toHaveBeenCalledWith("date", expect.any(Event));
    await expect(screen.getByRole("menu")).toBeInTheDocument();
  },
};

const onEmailClick = fn();

const ShareMenu = (args: Parameters<typeof BaseContextMenu.Root>[0]) => (
  <BaseContextMenu.Root {...args}>
    <BaseContextMenu.Trigger className={triggerStyles}>Right click here</BaseContextMenu.Trigger>
    <BaseContextMenu.Popup className={popupStyles}>
      <BaseContextMenu.Item className={itemStyles}>Copy</BaseContextMenu.Item>
      <BaseContextMenu.Submenu>
        <BaseContextMenu.SubmenuTrigger className={itemStyles} icon={<Chevron />}>Share</BaseContextMenu.SubmenuTrigger>
        <BaseContextMenu.Popup className={popupStyles}>
          <BaseContextMenu.Item className={itemStyles} onClick={onEmailClick}>Email</BaseContextMenu.Item>
          <BaseContextMenu.Item className={itemStyles}>Messages</BaseContextMenu.Item>
        </BaseContextMenu.Popup>
      </BaseContextMenu.Submenu>
    </BaseContextMenu.Popup>
  </BaseContextMenu.Root>
);

// A `Submenu` holds a `SubmenuTrigger` and its own `Popup`
export const Submenu: Story = {
  render: args => <ShareMenu {...args} />,
  play: async ({ canvas, userEvent }) => {
    openMenu(canvas.getByText("Right click here"));
    const share = await screen.findByRole("menuitem", { name: "Share" });
    await userEvent.click(share);
    const email = await screen.findByRole("menuitem", { name: "Email" });
    await waitFor(() => expect(email).toBeVisible());
    await expect(screen.getAllByRole("menu")).toHaveLength(2);
    await expect(share).toHaveAttribute("data-popup-open");
  },
};

// Arrow keys move into the submenu, and Enter picks an item and closes every menu
export const SubmenuKeyboard: Story = {
  render: args => <ShareMenu {...args} />,
  play: async ({ canvas, userEvent }) => {
    onEmailClick.mockClear();
    openMenu(canvas.getByText("Right click here"));
    const menu = await screen.findByRole("menu");
    const copy = screen.getByRole("menuitem", { name: "Copy" });
    const share = screen.getByRole("menuitem", { name: "Share" });

    // Keys pressed before the menu takes focus are lost, so wait for it first
    await waitFor(() => expect(menu).toContainElement(document.activeElement as HTMLElement));
    await userEvent.keyboard("{ArrowDown}");
    await waitFor(() => expect(copy).toHaveAttribute("data-highlighted"));
    await userEvent.keyboard("{ArrowDown}");
    await waitFor(() => expect(share).toHaveAttribute("data-highlighted"));

    await userEvent.keyboard("{ArrowRight}");
    const email = await screen.findByRole("menuitem", { name: "Email" });
    const submenu = email.closest<HTMLElement>("[role='menu']");
    await waitFor(() => expect(submenu).toContainElement(document.activeElement as HTMLElement));
    await waitFor(() => expect(email).toHaveAttribute("data-highlighted"));

    await userEvent.keyboard("{Enter}");
    await expect(onEmailClick).toHaveBeenCalledTimes(1);
    await closeMenu();
  },
};

// `backdrop` adds a full-screen layer behind the popup, styled through `renderBackdrop`
export const Backdrop: Story = {
  render: args => (
    <BaseContextMenu.Root {...args}>
      <BaseContextMenu.Trigger className={triggerStyles}>Right click here</BaseContextMenu.Trigger>
      <BaseContextMenu.Popup
        className={popupStyles}
        backdrop
        renderBackdrop={<div data-testid="backdrop" className="bg-black/10" />}
      >
        <BaseContextMenu.Item className={itemStyles}>Reload</BaseContextMenu.Item>
      </BaseContextMenu.Popup>
    </BaseContextMenu.Root>
  ),
  play: async ({ canvas }) => {
    openMenu(canvas.getByText("Right click here"));
    await screen.findByRole("menu");
    const backdrop = screen.getByTestId("backdrop");
    await expect(backdrop).toHaveClass("fixed", "inset-0", "bg-black/10");
  },
};
