import { cn } from "cn";
import { type ComponentProps, useState } from "react";
import { expect, fn, screen, waitFor } from "storybook/test";
import BaseButton from "../button/BaseButton";
import * as BaseMenu from "./BaseMenu";
import createMenuHandle from "./createMenuHandle";
import type { Meta, StoryObj } from "@storybook/react-vite";

// A neutral, Bootstrap-like look, the way an app themes the menu in its own wrapper
const buttonStyles = cn(
  "border border-neutral-300 bg-neutral-200 text-neutral-900",
  "hover:bg-neutral-300 focus-visible:outline-neutral-500 data-popup-open:bg-neutral-300",
);
const popupStyles = "min-w-40 rounded-md border border-neutral-200 bg-white py-1 text-sm text-neutral-900 shadow-lg";
const positioner = <div className="z-50" />;
const itemStyles = cn(
  "px-3 py-1.5 data-highlighted:bg-blue-600 data-highlighted:text-white",
  "data-disabled:text-neutral-400",
);
const groupLabelStyles = "px-3 py-1 text-xs font-semibold text-neutral-500 uppercase";
const separatorStyles = "my-1 h-px bg-neutral-200";

const Button = (props: ComponentProps<typeof BaseButton>) => (
  <BaseButton {...props} className={props.className ?? buttonStyles} />
);

const closeMenu = async () => {
  await waitFor(() => expect(screen.queryByRole("menu")).not.toBeInTheDocument());
};

const onEdit = fn();

const meta = {
  title: "Menu/BaseMenu",
  component: BaseMenu.Root,
  args: {
    onOpenChange: fn(),
  },
  render: args => (
    <BaseMenu.Root {...args}>
      <BaseMenu.Trigger render={<Button />}>Actions</BaseMenu.Trigger>
      <BaseMenu.Popup className={popupStyles} sideOffset={4} renderPositioner={positioner}>
        <BaseMenu.Item className={itemStyles} onClick={onEdit}>Edit</BaseMenu.Item>
        <BaseMenu.Item className={itemStyles}>Duplicate</BaseMenu.Item>
        <BaseMenu.Item className={itemStyles} disabled>Archive</BaseMenu.Item>
        <BaseMenu.Separator className={separatorStyles} />
        <BaseMenu.Item className={cn(itemStyles, "text-red-600 data-highlighted:bg-red-600")}>Delete</BaseMenu.Item>
      </BaseMenu.Popup>
    </BaseMenu.Root>
  ),
} satisfies Meta<typeof BaseMenu.Root>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ args, canvas, userEvent }) => {
    onEdit.mockClear();
    const trigger = canvas.getByRole("button", { name: "Actions" });
    await userEvent.click(trigger);
    const menu = await screen.findByRole("menu");
    // The popup fades in from `opacity: 0`, so visibility is only reached after the transition
    await waitFor(() => expect(menu).toBeVisible());
    await expect(trigger).toHaveAttribute("data-popup-open");
    await expect(screen.getAllByRole("menuitem").map(item => item.textContent))
      .toEqual(["Edit", "Duplicate", "Archive", "Delete"]);
    await expect(screen.getByRole("menuitem", { name: "Archive" })).toHaveAttribute("data-disabled");
    await expect(screen.getByRole("separator")).toBeInTheDocument();
    // `onOpenChange` gets the DOM event, not Base UI's event details (#55)
    await expect(args.onOpenChange).toHaveBeenCalledWith(true, expect.any(Event), expect.any(Element));

    await userEvent.click(screen.getByRole("menuitem", { name: "Edit" }));
    await expect(onEdit).toHaveBeenCalledOnce();
    await closeMenu();
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(false, expect.any(Event), expect.any(Element));
  },
};

export const Keyboard: Story = {
  play: async ({ canvas, userEvent }) => {
    canvas.getByRole("button", { name: "Actions" }).focus();
    await userEvent.keyboard("{Enter}");
    await screen.findByRole("menu");
    await waitFor(() => expect(screen.getByRole("menuitem", { name: "Edit" })).toHaveAttribute("data-highlighted"));
    await userEvent.keyboard("{ArrowDown}");
    await expect(screen.getByRole("menuitem", { name: "Duplicate" })).toHaveAttribute("data-highlighted");
    await userEvent.keyboard("{Escape}");
    await closeMenu();
    await expect(canvas.getByRole("button", { name: "Actions" })).toHaveFocus();
  },
};

const onShowGridChange = fn();

// Indicators are your own icons: the kit bundles none. Without `indicator`, `data-checked` still shows the state.
export const CheckboxAndRadioItems: Story = {
  render: () => (
    <BaseMenu.Root>
      <BaseMenu.Trigger render={<Button />}>View</BaseMenu.Trigger>
      <BaseMenu.Popup className={popupStyles} sideOffset={4} renderPositioner={positioner}>
        <BaseMenu.CheckboxItem
          className={itemStyles}
          defaultChecked
          onCheckedChange={onShowGridChange}
          indicator="✓"
        >
          Show grid
        </BaseMenu.CheckboxItem>
        <BaseMenu.CheckboxItem className={itemStyles} indicator="✓">
          Show rulers
        </BaseMenu.CheckboxItem>
        <BaseMenu.Separator className={separatorStyles} />
        <BaseMenu.Group>
          <BaseMenu.GroupLabel className={groupLabelStyles}>Sort by</BaseMenu.GroupLabel>
          <BaseMenu.RadioGroup defaultValue="name">
            {["name", "date", "size"].map(value => (
              <BaseMenu.RadioItem
                key={value}
                value={value}
                className={cn(itemStyles, "capitalize")}
                indicator="•"
              >
                {value}
              </BaseMenu.RadioItem>
            ))}
          </BaseMenu.RadioGroup>
        </BaseMenu.Group>
      </BaseMenu.Popup>
    </BaseMenu.Root>
  ),
  play: async ({ canvas, userEvent }) => {
    onShowGridChange.mockClear();
    await userEvent.click(canvas.getByRole("button", { name: "View" }));
    const grid = await screen.findByRole("menuitemcheckbox", { name: "Show grid" });
    await expect(grid).toHaveAttribute("aria-checked", "true");
    await expect(grid).toHaveAttribute("data-checked");

    // Checkbox and radio items keep the menu open
    await userEvent.click(grid);
    await expect(grid).toHaveAttribute("aria-checked", "false");
    await expect(onShowGridChange).toHaveBeenCalledWith(false, expect.any(Event));

    await expect(screen.getByRole("group", { name: "Sort by" })).toBeInTheDocument();
    await expect(screen.getByRole("menuitemradio", { name: "name" })).toHaveAttribute("aria-checked", "true");
    await userEvent.click(screen.getByRole("menuitemradio", { name: "date" }));
    await expect(screen.getByRole("menuitemradio", { name: "date" })).toHaveAttribute("data-checked");
    await expect(screen.getByRole("menuitemradio", { name: "name" })).toHaveAttribute("aria-checked", "false");
  },
};

const RadioDemo = () => {
  const [sort, setSort] = useState("name");
  return (
    <>
      <span data-testid="sort">{sort}</span>
      <BaseMenu.Root>
        <BaseMenu.Trigger render={<Button />}>Sort</BaseMenu.Trigger>
        <BaseMenu.Popup className={popupStyles} sideOffset={4} renderPositioner={positioner}>
          <BaseMenu.RadioGroup value={sort} onValueChange={setSort}>
            <BaseMenu.RadioItem value="name" className={itemStyles} closeOnClick>Name</BaseMenu.RadioItem>
            <BaseMenu.RadioItem value="date" className={itemStyles} closeOnClick>Date</BaseMenu.RadioItem>
          </BaseMenu.RadioGroup>
        </BaseMenu.Popup>
      </BaseMenu.Root>
    </>
  );
};

// A controlled radio group, with `closeOnClick` to close the menu on choice
export const ControlledRadioGroup: Story = {
  render: () => <RadioDemo />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Sort" }));
    await userEvent.click(await screen.findByRole("menuitemradio", { name: "Date" }));
    await expect(canvas.getByTestId("sort")).toHaveTextContent("date");
    await closeMenu();
  },
};

export const Submenu: Story = {
  render: () => (
    <BaseMenu.Root>
      <BaseMenu.Trigger render={<Button />}>File</BaseMenu.Trigger>
      <BaseMenu.Popup className={popupStyles} sideOffset={4} renderPositioner={positioner}>
        <BaseMenu.Item className={itemStyles}>New</BaseMenu.Item>
        <BaseMenu.Submenu>
          <BaseMenu.SubmenuTrigger className={cn(itemStyles, "data-popup-open:bg-neutral-100")} icon="›">
            Share
          </BaseMenu.SubmenuTrigger>
          <BaseMenu.Popup className={popupStyles} renderPositioner={positioner}>
            <BaseMenu.Item className={itemStyles}>Email</BaseMenu.Item>
            <BaseMenu.Item className={itemStyles}>Copy link</BaseMenu.Item>
          </BaseMenu.Popup>
        </BaseMenu.Submenu>
      </BaseMenu.Popup>
    </BaseMenu.Root>
  ),
  // Driven by the keyboard: moving the pointer from the submenu trigger to the submenu is timing-sensitive
  play: async ({ canvas, userEvent }) => {
    canvas.getByRole("button", { name: "File" }).focus();
    await userEvent.keyboard("{Enter}");
    await waitFor(() => expect(screen.getByRole("menuitem", { name: "New" })).toHaveAttribute("data-highlighted"));
    await userEvent.keyboard("{ArrowDown}");
    const share = screen.getByRole("menuitem", { name: "Share" });
    await waitFor(() => expect(share).toHaveAttribute("data-highlighted"));

    // The arrow key towards the submenu opens it and highlights its first item
    await userEvent.keyboard("{ArrowRight}");
    await waitFor(() => expect(screen.getByRole("menuitem", { name: "Email" })).toHaveAttribute("data-highlighted"));
    await expect(share).toHaveAttribute("data-popup-open");
    await expect(screen.getAllByRole("menu")).toHaveLength(2);

    // Choosing an item in the submenu closes the whole menu
    await userEvent.keyboard("{ArrowDown}");
    await waitFor(() => expect(screen.getByRole("menuitem", { name: "Copy link" })).toHaveAttribute("data-highlighted"));
    await userEvent.keyboard("{Enter}");
    await closeMenu();
  },
};

// A stand-in for a router's link component (e.g. Next.js `Link`)
const RouterLink = ({ to, children, ...props }: ComponentProps<"a"> & { to: string }) => (
  <a {...props} href={to} data-router-link="">{children}</a>
);

// `render` puts your router's link in the menu
export const LinkItems: Story = {
  render: () => (
    <BaseMenu.Root>
      <BaseMenu.Trigger render={<Button />}>Account</BaseMenu.Trigger>
      <BaseMenu.Popup className={popupStyles} sideOffset={4} renderPositioner={positioner}>
        <BaseMenu.LinkItem className={itemStyles} render={<RouterLink to="#profile" />}>Profile</BaseMenu.LinkItem>
        <BaseMenu.LinkItem className={itemStyles} href="#settings">Settings</BaseMenu.LinkItem>
      </BaseMenu.Popup>
    </BaseMenu.Root>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Account" }));
    const profile = await screen.findByRole("menuitem", { name: "Profile" });
    await expect(profile.tagName).toBe("A");
    await expect(profile).toHaveAttribute("href", "#profile");
    await expect(profile).toHaveAttribute("data-router-link");
    await expect(screen.getByRole("menuitem", { name: "Settings" })).toHaveAttribute("href", "#settings");
    // Links aren't clicked: the test page has `<base target="_parent">`, so following one closes the test runner
  },
};

const labels = ["Bug", "Feature", "Documentation", "Question"];

// `filterable` adds a search box. Items go in a `List`, so the box stays in place while they scroll.
export const Filterable: Story = {
  render: () => (
    <BaseMenu.Root filterable>
      <BaseMenu.Trigger render={<Button />}>Labels</BaseMenu.Trigger>
      <BaseMenu.Popup className={cn(popupStyles, "flex w-56 flex-col pt-0")} sideOffset={4} renderPositioner={positioner}>
        <div className="relative flex items-center border-b border-neutral-200">
          <BaseMenu.Input
            aria-label="Search labels"
            placeholder="Search labels"
            className="w-full px-3 py-2 outline-none"
          />
          <BaseMenu.Clear aria-label="Clear" className="absolute right-2 px-1 text-neutral-500">×</BaseMenu.Clear>
        </div>
        <BaseMenu.Empty className="px-3 py-1.5 text-neutral-500">No labels found</BaseMenu.Empty>
        <BaseMenu.List className="pt-1">
          {labels.map(label => (
            <BaseMenu.CheckboxItem key={label} className={itemStyles}>{label}</BaseMenu.CheckboxItem>
          ))}
        </BaseMenu.List>
      </BaseMenu.Popup>
    </BaseMenu.Root>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Labels" }));
    const input = await screen.findByRole("searchbox", { name: "Search labels" });
    await userEvent.type(input, "ue");
    await waitFor(() => expect(screen.getAllByRole("menuitemcheckbox").map(item => item.textContent))
      .toEqual(["Question"]));

    await userEvent.clear(input);
    await userEvent.type(input, "xyz");
    await waitFor(() => expect(screen.queryAllByRole("menuitemcheckbox")).toHaveLength(0));
    await screen.findByText("No labels found");

    // The clear button is `aria-hidden` (a pointer shortcut, out of the tab order), so it has no accessible
    // name to query by role: find it by its label instead
    const clear = screen.getByLabelText("Clear");
    await expect(clear).toHaveAttribute("aria-hidden", "true");
    await userEvent.click(clear);
    await waitFor(() => expect(screen.getAllByRole("menuitemcheckbox")).toHaveLength(labels.length));
    await expect(input).toHaveValue("");
  },
};

type Row = { id: string, name: string };

const rowMenu = createMenuHandle<Row>();
const onRename = fn();

const HandleDemo = () => (
  <>
    <div className="flex flex-col gap-2">
      {[{ id: "1", name: "Report.pdf" }, { id: "2", name: "Photo.png" }].map(row => (
        <div key={row.id} className="flex items-center gap-2">
          <span className="w-24">{row.name}</span>
          <BaseMenu.Trigger id={`row-${row.id}`} handle={rowMenu} payload={row} render={<Button />}>
            {`Options for ${row.name}`}
          </BaseMenu.Trigger>
        </div>
      ))}
    </div>
    <Button onClick={() => rowMenu.open("row-2")}>Open from code</Button>
    <BaseMenu.Root handle={rowMenu}>
      {({ payload }) => payload && (
        <BaseMenu.Popup className={popupStyles} sideOffset={4} renderPositioner={positioner}>
          <BaseMenu.Group>
            <BaseMenu.GroupLabel className={groupLabelStyles}>{payload.name}</BaseMenu.GroupLabel>
            <BaseMenu.Item className={itemStyles} onClick={() => onRename(payload.id)}>Rename</BaseMenu.Item>
            <BaseMenu.Item className={itemStyles} onClick={() => rowMenu.close()} closeOnClick={false}>
              Close
            </BaseMenu.Item>
          </BaseMenu.Group>
        </BaseMenu.Popup>
      )}
    </BaseMenu.Root>
  </>
);

// One menu for many rows: triggers pass a `payload`, the menu's children get it
export const DetachedTriggers: Story = {
  render: () => <HandleDemo />,
  play: async ({ canvas, userEvent }) => {
    onRename.mockClear();
    await userEvent.click(canvas.getByRole("button", { name: "Options for Photo.png" }));
    await screen.findByText("Photo.png", { selector: "[role=menu] *" });
    await expect(rowMenu.isOpen).toBe(true);
    await userEvent.click(screen.getByRole("menuitem", { name: "Rename" }));
    await expect(onRename).toHaveBeenCalledWith("2");
    await closeMenu();
    await expect(rowMenu.isOpen).toBe(false);

    // `open(triggerId)` opens it as if that trigger was pressed, `close()` closes it
    await userEvent.click(canvas.getByRole("button", { name: "Open from code" }));
    await screen.findByText("Photo.png", { selector: "[role=menu] *" });
    await expect(canvas.getByRole("button", { name: "Options for Photo.png" })).toHaveAttribute("data-popup-open");
    await userEvent.click(screen.getByRole("menuitem", { name: "Close" }));
    await closeMenu();
  },
};

// `openOnHover` opens the menu when the pointer rests on the trigger
export const OpenOnHover: Story = {
  render: () => (
    <BaseMenu.Root>
      <BaseMenu.Trigger render={<Button />} openOnHover delay={0}>Hover me</BaseMenu.Trigger>
      <BaseMenu.Popup className={popupStyles} sideOffset={4} renderPositioner={positioner}>
        <BaseMenu.Item className={itemStyles}>Edit</BaseMenu.Item>
      </BaseMenu.Popup>
    </BaseMenu.Root>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.hover(canvas.getByRole("button", { name: "Hover me" }));
    await screen.findByRole("menuitem", { name: "Edit" });
  },
};
