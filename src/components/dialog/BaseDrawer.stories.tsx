import { cn } from "cn";
import { useState } from "react";
import { expect, fn, screen, waitFor } from "storybook/test";
import BaseButton from "../button/BaseButton";
import * as BaseDrawer from "./BaseDrawer";
import createDrawerHandle from "./createDrawerHandle";
import type { Meta, StoryObj } from "@storybook/react-vite";

// A neutral, Bootstrap-like look, the way an app themes the drawer in its own wrapper
const buttonStyles = cn(
  "border border-neutral-300 bg-neutral-200 text-neutral-900",
  "hover:bg-neutral-300 focus-visible:outline-neutral-500",
);
const sheetStyles = "rounded-t-xl border-t border-neutral-200 bg-white p-6 pb-8 text-neutral-900 shadow-lg";
const sideStyles = "border-neutral-200 bg-white p-6 text-neutral-900 shadow-lg";

const Button = (props: Parameters<typeof BaseButton>[0]) => <BaseButton {...props} className={props.className ?? buttonStyles} />;

const Handlebar = () => <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-neutral-300" />;

const closeDrawer = async () => {
  await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
};

const meta = {
  title: "Dialog/BaseDrawer",
  component: BaseDrawer.Root,
  args: {
    onOpenChange: fn(),
  },
  render: args => (
    <BaseDrawer.Root {...args}>
      <BaseDrawer.Trigger render={<Button />}>Open drawer</BaseDrawer.Trigger>
      <BaseDrawer.Popup className={sheetStyles} renderBackdrop={<div data-testid="backdrop" />}>
        <Handlebar />
        <BaseDrawer.Content className="mx-auto max-w-md">
          <BaseDrawer.Title>Notifications</BaseDrawer.Title>
          <BaseDrawer.Description className="text-neutral-600">You are all caught up.</BaseDrawer.Description>
          <div className="mt-6 flex justify-end">
            <BaseDrawer.Close render={<Button />}>Close</BaseDrawer.Close>
          </div>
        </BaseDrawer.Content>
      </BaseDrawer.Popup>
    </BaseDrawer.Root>
  ),
} satisfies Meta<typeof BaseDrawer.Root>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Open drawer" }));
    const drawer = await screen.findByRole("dialog", { name: "Notifications" });
    await expect(drawer).toHaveAccessibleDescription("You are all caught up.");
    await expect(drawer).toHaveAttribute("data-swipe-direction", "down");
    await expect(drawer).toHaveClass("w-full");
    await expect(screen.getByTestId("backdrop")).toBeInTheDocument();
    // `onOpenChange` gets the DOM event, not Base UI's event details (#55)
    await expect(args.onOpenChange).toHaveBeenCalledWith(true, expect.any(Event), expect.any(Element));

    await userEvent.click(screen.getByRole("button", { name: "Close" }));
    await closeDrawer();
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(false, expect.any(Event), expect.any(Element));
  },
};

export const EscapeKey: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Open drawer" }));
    const drawer = await screen.findByRole("dialog");
    await waitFor(() => expect(drawer).toHaveFocus());
    await userEvent.keyboard("{Escape}");
    await closeDrawer();
  },
};

const directions = ["left", "right", "up"] as const;

const sideClasses = {
  left: "rounded-r-xl border-r",
  right: "rounded-l-xl border-l",
  up: "rounded-b-xl border-b",
};

// `swipeDirection` picks the edge the drawer sits on and the swipe that dismisses it
export const Edges: Story = {
  render: () => (
    <div className="flex gap-2">
      {directions.map(direction => (
        <BaseDrawer.Root key={direction} swipeDirection={direction}>
          <BaseDrawer.Trigger render={<Button />}>{direction}</BaseDrawer.Trigger>
          <BaseDrawer.Popup size="sm" className={cn(sideStyles, sideClasses[direction])}>
            <BaseDrawer.Title>{`From ${direction}`}</BaseDrawer.Title>
            <BaseDrawer.Close render={<Button />}>Close</BaseDrawer.Close>
          </BaseDrawer.Popup>
        </BaseDrawer.Root>
      ))}
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    for (const direction of directions) {
      await userEvent.click(canvas.getByRole("button", { name: direction }));
      const drawer = await screen.findByRole("dialog", { name: `From ${direction}` });
      await expect(drawer).toHaveAttribute("data-swipe-direction", direction);
      if (direction === "up") {
        // `size` only sets the width of side drawers
        await expect(drawer).toHaveClass("w-full");
        await expect(drawer).not.toHaveClass("w-80");
      } else {
        await expect(drawer).toHaveClass("w-80", "h-full");
      }
      await userEvent.click(screen.getByRole("button", { name: "Close" }));
      await closeDrawer();
    }
  },
};

const ControlledDemo = () => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open from state</Button>
      <span data-testid="state">{open ? "open" : "closed"}</span>
      <BaseDrawer.Root open={open} onOpenChange={setOpen} swipeDirection="right">
        <BaseDrawer.Popup className={cn(sideStyles, "rounded-l-xl border-l")}>
          <BaseDrawer.Title>Controlled</BaseDrawer.Title>
          <BaseDrawer.Close render={<Button />}>Close</BaseDrawer.Close>
        </BaseDrawer.Popup>
      </BaseDrawer.Root>
    </>
  );
};

export const Controlled: Story = {
  render: () => <ControlledDemo />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Open from state" }));
    await screen.findByRole("dialog", { name: "Controlled" });
    await userEvent.click(screen.getByRole("button", { name: "Close" }));
    await closeDrawer();
    await expect(canvas.getByTestId("state")).toHaveTextContent("closed");
  },
};

const menuDrawer = createDrawerHandle<{ name: string }>();

// Triggers anywhere on the page share one drawer through a handle, and pass it a payload
export const Handle: Story = {
  render: () => (
    <>
      <div className="flex gap-2">
        <BaseDrawer.Trigger handle={menuDrawer} payload={{ name: "Alpha" }} render={<Button />}>Alpha</BaseDrawer.Trigger>
        <Button onClick={() => menuDrawer.openWithPayload({ name: "Gamma" })}>Open from code</Button>
      </div>
      <BaseDrawer.Root handle={menuDrawer}>
        {({ payload }) => payload && (
          <BaseDrawer.Popup className={sheetStyles}>
            <BaseDrawer.Title>{`Details of ${payload.name}`}</BaseDrawer.Title>
            <BaseDrawer.Close render={<Button />}>Close</BaseDrawer.Close>
          </BaseDrawer.Popup>
        )}
      </BaseDrawer.Root>
    </>
  ),
  play: async ({ canvas, userEvent }) => {
    await expect(menuDrawer.isOpen).toBe(false);

    await userEvent.click(canvas.getByRole("button", { name: "Alpha" }));
    await screen.findByRole("dialog", { name: "Details of Alpha" });
    await expect(menuDrawer.isOpen).toBe(true);
    await userEvent.click(screen.getByRole("button", { name: "Close" }));
    await closeDrawer();

    await userEvent.click(canvas.getByRole("button", { name: "Open from code" }));
    await screen.findByRole("dialog", { name: "Details of Gamma" });
    menuDrawer.close();
    await closeDrawer();
    await expect(menuDrawer.isOpen).toBe(false);
  },
};

// A drawer opened from another one stacks on top of it, without a second backdrop
export const Nested: Story = {
  render: () => (
    <BaseDrawer.Root>
      <BaseDrawer.Trigger render={<Button />}>Settings</BaseDrawer.Trigger>
      <BaseDrawer.Popup className={sheetStyles} renderBackdrop={<div data-testid="backdrop" />}>
        <BaseDrawer.Title>Settings</BaseDrawer.Title>
        <BaseDrawer.Root>
          <BaseDrawer.Trigger render={<Button />}>Advanced</BaseDrawer.Trigger>
          <BaseDrawer.Popup className={sheetStyles} renderBackdrop={<div data-testid="backdrop" />}>
            <BaseDrawer.Title>Advanced settings</BaseDrawer.Title>
            <BaseDrawer.Close render={<Button />}>Back</BaseDrawer.Close>
          </BaseDrawer.Popup>
        </BaseDrawer.Root>
      </BaseDrawer.Popup>
    </BaseDrawer.Root>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Settings" }));
    const outer = await screen.findByRole("dialog", { name: "Settings" });
    await userEvent.click(screen.getByRole("button", { name: "Advanced" }));
    const inner = await screen.findByRole("dialog", { name: "Advanced settings" });
    await waitFor(() => expect(outer).toHaveAttribute("data-nested-drawer-open"));
    await expect(screen.getAllByTestId("backdrop")).toHaveLength(1);
    await userEvent.click(screen.getByRole("button", { name: "Back" }));
    await waitFor(() => expect(inner).not.toBeInTheDocument());
    await expect(outer).toBeInTheDocument();
  },
};

// The app inside `Indent` scales down while a drawer is open, over the `IndentBackground`
export const Indent: Story = {
  render: () => (
    <BaseDrawer.Provider>
      <BaseDrawer.IndentBackground
        data-testid="indent-background"
        className="bg-neutral-900 opacity-0 transition-opacity duration-450 data-active:opacity-100"
      />
      <BaseDrawer.Indent data-testid="indent" className="min-h-64 rounded-xl bg-white p-6">
        <p className="mb-4">The app&apos;s main UI</p>
        <BaseDrawer.Root>
          <BaseDrawer.Trigger render={<Button />}>Open drawer</BaseDrawer.Trigger>
          <BaseDrawer.Popup className={sheetStyles}>
            <Handlebar />
            <BaseDrawer.Title>Indented</BaseDrawer.Title>
            <BaseDrawer.Close render={<Button />}>Close</BaseDrawer.Close>
          </BaseDrawer.Popup>
        </BaseDrawer.Root>
      </BaseDrawer.Indent>
    </BaseDrawer.Provider>
  ),
  play: async ({ canvas, userEvent }) => {
    const indent = canvas.getByTestId("indent");
    await expect(indent).toHaveAttribute("data-inactive");
    await userEvent.click(canvas.getByRole("button", { name: "Open drawer" }));
    await screen.findByRole("dialog", { name: "Indented" });
    await waitFor(() => expect(indent).toHaveAttribute("data-active"));
    await expect(canvas.getByTestId("indent-background")).toHaveAttribute("data-active");
    await userEvent.click(screen.getByRole("button", { name: "Close" }));
    await closeDrawer();
    await waitFor(() => expect(indent).toHaveAttribute("data-inactive"));
  },
};

// Swiping from the `SwipeArea` on the drawer's edge opens it. Try it on a touch screen
export const SwipeArea: Story = {
  render: () => (
    <BaseDrawer.Root swipeDirection="left">
      <BaseDrawer.SwipeArea data-testid="swipe-area" className="bg-neutral-500/10" />
      <p>Swipe right from the left edge.</p>
      <BaseDrawer.Popup className={cn(sideStyles, "rounded-r-xl border-r")}>
        <BaseDrawer.Title>Navigation</BaseDrawer.Title>
        <BaseDrawer.Close render={<Button />}>Close</BaseDrawer.Close>
      </BaseDrawer.Popup>
    </BaseDrawer.Root>
  ),
  play: async ({ canvas }) => {
    const area = canvas.getByTestId("swipe-area");
    // A `left` drawer opens with a swipe to the right, from the left edge
    await expect(area).toHaveAttribute("data-swipe-direction", "right");
    await expect(area).toHaveClass("fixed", "left-0", "inset-y-0", "w-10");
    await expect(area).toHaveAttribute("data-closed");
  },
};

// Bottom drawers can rest at snap points. `1` is the full height
export const SnapPoints: Story = {
  render: () => (
    <BaseDrawer.Root snapPoints={["10rem", 1]}>
      <BaseDrawer.Trigger render={<Button />}>Open drawer</BaseDrawer.Trigger>
      <BaseDrawer.Popup className={cn(sheetStyles, "h-[calc(100dvh-3rem)]")}>
        <Handlebar />
        <BaseDrawer.Title>Snap points</BaseDrawer.Title>
        <p className="text-neutral-600">Drag the drawer up to expand it.</p>
      </BaseDrawer.Popup>
    </BaseDrawer.Root>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Open drawer" }));
    const drawer = await screen.findByRole("dialog", { name: "Snap points" });
    // It opens at the first snap point, not expanded
    await expect(drawer).not.toHaveAttribute("data-expanded");
  },
};

// A class on the `renderBackdrop` element replaces the kit's conflicting class instead of joining it (#14)
export const BackdropClassName: Story = {
  render: () => (
    <BaseDrawer.Root>
      <BaseDrawer.Trigger render={<Button />}>Open drawer</BaseDrawer.Trigger>
      <BaseDrawer.Popup renderBackdrop={<div data-testid="backdrop" className="opacity-50" />} className={sheetStyles}>
        <BaseDrawer.Title>Backdrop</BaseDrawer.Title>
      </BaseDrawer.Popup>
    </BaseDrawer.Root>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Open drawer" }));
    const backdrop = await screen.findByTestId("backdrop");
    await expect(backdrop).toHaveClass("opacity-50");
    await expect(backdrop).not.toHaveClass("opacity-[calc(0.2*(1-var(--drawer-swipe-progress)))]");
  },
};
