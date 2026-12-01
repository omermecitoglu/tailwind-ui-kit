import { cn } from "cn";
import { expect, fn, screen, waitFor } from "storybook/test";
import BaseMenubar from "./BaseMenubar";
import type { Meta, StoryObj } from "@storybook/react-vite";

// A neutral, Bootstrap-like look, the way an app themes the menubar in its own wrapper
const menubarStyles = "gap-1 rounded-md border border-neutral-200 bg-neutral-50 p-1 text-sm text-neutral-900";
const triggerStyles = cn(
  "rounded px-3 py-1 hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-neutral-500",
  "data-popup-open:bg-neutral-200 data-disabled:text-neutral-400",
);
const popupStyles = "min-w-44 rounded-md border border-neutral-200 bg-white py-1 text-sm text-neutral-900 shadow-lg";
const positioner = <div className="z-50" />;
const itemStyles = cn(
  "px-3 py-1.5 data-highlighted:bg-blue-600 data-highlighted:text-white",
  "data-disabled:text-neutral-400",
);
const separatorStyles = "my-1 h-px bg-neutral-200";

const closeMenus = async () => {
  await waitFor(() => expect(screen.queryByRole("menu")).not.toBeInTheDocument());
};

const onSave = fn();

const meta = {
  title: "Menu/BaseMenubar",
  component: BaseMenubar,
  args: {
    className: menubarStyles,
  },
  render: args => (
    <BaseMenubar {...args}>
      <BaseMenubar.Menu>
        <BaseMenubar.Menu.Trigger className={triggerStyles}>File</BaseMenubar.Menu.Trigger>
        <BaseMenubar.Menu.Popup className={popupStyles} sideOffset={6} renderPositioner={positioner}>
          <BaseMenubar.Menu.Item className={itemStyles}>New</BaseMenubar.Menu.Item>
          <BaseMenubar.Menu.Item className={itemStyles}>Open…</BaseMenubar.Menu.Item>
          <BaseMenubar.Menu.Item className={itemStyles} onClick={onSave}>Save</BaseMenubar.Menu.Item>
          <BaseMenubar.Menu.Separator className={separatorStyles} />
          <BaseMenubar.Menu.Submenu>
            <BaseMenubar.Menu.SubmenuTrigger className={cn(itemStyles, "data-popup-open:bg-neutral-100")} icon="›">
              Export
            </BaseMenubar.Menu.SubmenuTrigger>
            <BaseMenubar.Menu.Popup className={popupStyles} renderPositioner={positioner}>
              <BaseMenubar.Menu.Item className={itemStyles}>PDF</BaseMenubar.Menu.Item>
              <BaseMenubar.Menu.Item className={itemStyles}>PNG</BaseMenubar.Menu.Item>
            </BaseMenubar.Menu.Popup>
          </BaseMenubar.Menu.Submenu>
        </BaseMenubar.Menu.Popup>
      </BaseMenubar.Menu>
      <BaseMenubar.Menu>
        <BaseMenubar.Menu.Trigger className={triggerStyles}>Edit</BaseMenubar.Menu.Trigger>
        <BaseMenubar.Menu.Popup className={popupStyles} sideOffset={6} renderPositioner={positioner}>
          <BaseMenubar.Menu.Item className={itemStyles}>Undo</BaseMenubar.Menu.Item>
          <BaseMenubar.Menu.Item className={itemStyles} disabled>Redo</BaseMenubar.Menu.Item>
          <BaseMenubar.Menu.Separator className={separatorStyles} />
          <BaseMenubar.Menu.Item className={itemStyles}>Cut</BaseMenubar.Menu.Item>
          <BaseMenubar.Menu.Item className={itemStyles}>Copy</BaseMenubar.Menu.Item>
          <BaseMenubar.Menu.Item className={itemStyles}>Paste</BaseMenubar.Menu.Item>
        </BaseMenubar.Menu.Popup>
      </BaseMenubar.Menu>
      <BaseMenubar.Menu>
        <BaseMenubar.Menu.Trigger className={triggerStyles}>View</BaseMenubar.Menu.Trigger>
        <BaseMenubar.Menu.Popup className={popupStyles} sideOffset={6} renderPositioner={positioner}>
          <BaseMenubar.Menu.CheckboxItem className={itemStyles} defaultChecked indicator="✓">
            Show toolbar
          </BaseMenubar.Menu.CheckboxItem>
          <BaseMenubar.Menu.CheckboxItem className={itemStyles} indicator="✓">
            Show status bar
          </BaseMenubar.Menu.CheckboxItem>
        </BaseMenubar.Menu.Popup>
      </BaseMenubar.Menu>
    </BaseMenubar>
  ),
} satisfies Meta<typeof BaseMenubar>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    onSave.mockClear();
    const menubar = canvas.getByRole("menubar");
    await expect(menubar).toHaveAttribute("data-orientation", "horizontal");
    await expect(menubar).toHaveAttribute("data-modal");
    // Triggers inside a menubar are menu items of the menubar
    await expect(canvas.getAllByRole("menuitem").map(trigger => trigger.textContent)).toEqual(["File", "Edit", "View"]);

    const file = canvas.getByRole("menuitem", { name: "File" });
    await userEvent.click(file);
    const menu = await screen.findByRole("menu");
    // The popup fades in from `opacity: 0`, so visibility is only reached after the transition
    await waitFor(() => expect(menu).toBeVisible());
    await expect(file).toHaveAttribute("data-popup-open");
    await expect(screen.getByRole("menuitem", { name: "Save" })).toBeInTheDocument();

    // While a menu is open, hovering another trigger switches to its menu
    const edit = canvas.getByRole("menuitem", { name: "Edit" });
    await userEvent.hover(edit);
    await waitFor(() => expect(edit).toHaveAttribute("data-popup-open"));
    await waitFor(() => expect(screen.getByRole("menuitem", { name: "Undo" })).toBeInTheDocument());
    await waitFor(() => expect(screen.queryByRole("menuitem", { name: "Save" })).not.toBeInTheDocument());
    await expect(file).not.toHaveAttribute("data-popup-open");

    await userEvent.keyboard("{Escape}");
    await closeMenus();
  },
};

export const ItemClick: Story = {
  play: async ({ canvas, userEvent }) => {
    onSave.mockClear();
    await userEvent.click(canvas.getByRole("menuitem", { name: "File" }));
    const save = await screen.findByRole("menuitem", { name: "Save" });
    await waitFor(() => expect(save).toBeVisible());
    await userEvent.click(save);
    await expect(onSave).toHaveBeenCalledOnce();
    await closeMenus();
  },
};

export const Keyboard: Story = {
  play: async ({ canvas, userEvent }) => {
    const file = canvas.getByRole("menuitem", { name: "File" });
    const edit = canvas.getByRole("menuitem", { name: "Edit" });
    const view = canvas.getByRole("menuitem", { name: "View" });
    file.focus();

    // The arrow keys move between the triggers, and wrap around (`loopFocus`)
    await userEvent.keyboard("{ArrowRight}");
    await expect(edit).toHaveFocus();
    await userEvent.keyboard("{ArrowRight}");
    await expect(view).toHaveFocus();
    await userEvent.keyboard("{ArrowRight}");
    await expect(file).toHaveFocus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(view).toHaveFocus();

    // Enter opens the focused trigger's menu, Escape closes it and returns focus
    await userEvent.keyboard("{Enter}");
    const toolbar = await screen.findByRole("menuitemcheckbox", { name: /Show toolbar/ });
    await expect(toolbar).toHaveAttribute("data-checked");
    await userEvent.keyboard("{Escape}");
    await closeMenus();
    await waitFor(() => expect(view).toHaveFocus());
  },
};

// Submenus work as in `BaseMenu`, and report themselves on the menubar with `data-has-submenu-open`
export const Submenu: Story = {
  play: async ({ canvas, userEvent }) => {
    const menubar = canvas.getByRole("menubar");
    canvas.getByRole("menuitem", { name: "File" }).focus();
    await userEvent.keyboard("{Enter}");
    await waitFor(() => expect(screen.getByRole("menuitem", { name: "New" })).toHaveAttribute("data-highlighted"));
    await expect(menubar).not.toHaveAttribute("data-has-submenu-open");

    const exportTrigger = screen.getByRole("menuitem", { name: "Export" });
    await userEvent.keyboard("{ArrowDown}{ArrowDown}{ArrowDown}");
    await expect(exportTrigger).toHaveAttribute("data-highlighted");
    await userEvent.keyboard("{ArrowRight}");
    await waitFor(() => expect(screen.getByRole("menuitem", { name: "PDF" })).toHaveAttribute("data-highlighted"));
    await expect(exportTrigger).toHaveAttribute("data-popup-open");
    await expect(menubar).toHaveAttribute("data-has-submenu-open");

    await userEvent.keyboard("{Enter}");
    await closeMenus();
  },
};

export const Vertical: Story = {
  args: {
    orientation: "vertical",
    className: cn(menubarStyles, "w-40"),
  },
  play: async ({ canvas, userEvent }) => {
    const menubar = canvas.getByRole("menubar");
    await expect(menubar).toHaveAttribute("data-orientation", "vertical");
    await expect(menubar).toHaveAttribute("aria-orientation", "vertical");
    await expect(menubar).toHaveClass("flex-col");
    await expect(getComputedStyle(menubar).flexDirection).toBe("column");

    const file = canvas.getByRole("menuitem", { name: "File" });
    file.focus();
    await userEvent.keyboard("{ArrowDown}");
    await expect(canvas.getByRole("menuitem", { name: "Edit" })).toHaveFocus();
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
  },
  play: async ({ canvas, userEvent }) => {
    const file = canvas.getByRole("menuitem", { name: "File" });
    await expect(file).toHaveAttribute("data-disabled");
    await userEvent.click(file);
    await expect(screen.queryByRole("menu")).not.toBeInTheDocument();
  },
};

// `modal={false}` keeps the page usable and scrollable while a menu is open
export const NonModal: Story = {
  args: {
    modal: false,
  },
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("menubar")).not.toHaveAttribute("data-modal");
    await userEvent.click(canvas.getByRole("menuitem", { name: "Edit" }));
    await waitFor(() => expect(screen.getByRole("menuitem", { name: "Undo" })).toBeInTheDocument());
    await userEvent.keyboard("{Escape}");
    await closeMenus();
  },
};
