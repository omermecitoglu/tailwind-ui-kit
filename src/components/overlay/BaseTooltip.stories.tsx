import { cn } from "cn";
import { type ComponentProps } from "react";
import { expect, fn, screen, waitFor } from "storybook/test";
import BaseButton from "../button/BaseButton";
import TooltipProvider from "../providers/TooltipProvider";
import * as BaseTooltip from "./BaseTooltip";
import createTooltipHandle from "./createTooltipHandle";
import type { Meta, StoryObj } from "@storybook/react-vite";

// A neutral, Bootstrap-like look, the way an app themes the tooltip in its own wrapper
const buttonStyles = cn(
  "border border-neutral-300 bg-neutral-200 text-neutral-900",
  "hover:bg-neutral-300 focus-visible:outline-neutral-500",
);
const popupStyles = "max-w-56 rounded bg-neutral-900 px-2 py-1 text-center text-xs text-white shadow";
const arrowStyles = cn(
  "size-2 rotate-45 bg-neutral-900",
  "data-[side=top]:-bottom-1 data-[side=bottom]:-top-1 data-[side=left]:-right-1 data-[side=right]:-left-1",
);

const Button = (props: ComponentProps<typeof BaseButton>) => (
  <BaseButton {...props} className={props.className ?? buttonStyles} />
);

const findTooltip = (text: string) => screen.findByText(text, { selector: "[data-side]" });

const closeTooltip = async (text: string) => {
  await waitFor(() => expect(screen.queryByText(text)).not.toBeInTheDocument());
};

const meta = {
  title: "Overlay/BaseTooltip",
  component: BaseTooltip.Root,
  args: {
    onOpenChange: fn(),
  },
  // Room above the trigger, so the popup isn't flipped to the bottom
  render: args => (
    <div className="p-16">
      <BaseTooltip.Root {...args}>
        <BaseTooltip.Trigger render={<Button />} delay={0}>Save</BaseTooltip.Trigger>
        <BaseTooltip.Popup className={popupStyles} sideOffset={8}>
          Saves your changes
          <BaseTooltip.Arrow className={arrowStyles} />
        </BaseTooltip.Popup>
      </BaseTooltip.Root>
    </div>
  ),
} satisfies Meta<typeof BaseTooltip.Root>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Save" });
    await userEvent.hover(trigger);
    const popup = await findTooltip("Saves your changes");
    // The popup fades in from `opacity: 0`, so visibility is only reached after the transition
    await waitFor(() => expect(popup).toBeVisible());
    await expect(popup).toHaveAttribute("data-side", "top");
    await expect(popup).toHaveAttribute("data-open");
    await expect(trigger).toHaveAttribute("data-popup-open");
    // `onOpenChange` gets the DOM event, not Base UI's event details (#55)
    await expect(args.onOpenChange).toHaveBeenCalledWith(true, expect.any(Event), expect.any(Element));

    await userEvent.unhover(trigger);
    await closeTooltip("Saves your changes");
    await expect(trigger).not.toHaveAttribute("data-popup-open");
  },
};

// Keyboard focus opens the tooltip right away, and Escape closes it
export const Keyboard: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab();
    await expect(canvas.getByRole("button", { name: "Save" })).toHaveFocus();
    await findTooltip("Saves your changes");
    await userEvent.keyboard("{Escape}");
    await closeTooltip("Saves your changes");
  },
};

// `side` places the popup, and the arrow follows it through `data-side`
export const Sides: Story = {
  render: () => (
    <div className="flex gap-2 p-16">
      {(["top", "right", "bottom", "left"] as const).map(side => (
        <BaseTooltip.Root key={side}>
          <BaseTooltip.Trigger render={<Button />} delay={0}>{side}</BaseTooltip.Trigger>
          <BaseTooltip.Popup className={popupStyles} side={side} sideOffset={8}>
            {`On the ${side}`}
            <BaseTooltip.Arrow className={arrowStyles} />
          </BaseTooltip.Popup>
        </BaseTooltip.Root>
      ))}
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.hover(canvas.getByRole("button", { name: "left" }));
    const popup = await findTooltip("On the left");
    await expect(popup).toHaveAttribute("data-side", "left");
    await expect(popup.querySelector("[data-side]")).toHaveAttribute("data-side", "left");
    await userEvent.unhover(canvas.getByRole("button", { name: "left" }));
    await closeTooltip("On the left");
  },
};

// `TooltipProvider` shares the delay: once one tooltip is shown, the next one opens instantly
export const Provider: Story = {
  render: () => (
    <TooltipProvider delay={0}>
      <div className="flex gap-2">
        {["Bold", "Italic", "Underline"].map(label => (
          <BaseTooltip.Root key={label}>
            <BaseTooltip.Trigger render={<Button />}>{label}</BaseTooltip.Trigger>
            <BaseTooltip.Popup className={popupStyles} sideOffset={8}>
              {`Make the text ${label.toLowerCase()}`}
              <BaseTooltip.Arrow className={arrowStyles} />
            </BaseTooltip.Popup>
          </BaseTooltip.Root>
        ))}
      </div>
    </TooltipProvider>
  ),
  play: async ({ canvas, userEvent }) => {
    // The trigger sets no `delay`, so the provider's `0` applies instead of the default 600 ms
    await userEvent.hover(canvas.getByRole("button", { name: "Bold" }));
    await findTooltip("Make the text bold");
    await userEvent.hover(canvas.getByRole("button", { name: "Italic" }));
    await findTooltip("Make the text italic");
    await closeTooltip("Make the text bold");
    await userEvent.unhover(canvas.getByRole("button", { name: "Italic" }));
    await closeTooltip("Make the text italic");
  },
};

// A `disabled` trigger keeps its element enabled but never opens the tooltip
export const DisabledTrigger: Story = {
  render: () => (
    <BaseTooltip.Root>
      <BaseTooltip.Trigger render={<Button />} delay={0} disabled>Save</BaseTooltip.Trigger>
      <BaseTooltip.Popup className={popupStyles} sideOffset={8}>Saves your changes</BaseTooltip.Popup>
    </BaseTooltip.Root>
  ),
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Save" });
    await expect(trigger).toHaveAttribute("data-trigger-disabled");
    await expect(trigger).toBeEnabled();
    await userEvent.hover(trigger);
    await new Promise(resolve => setTimeout(resolve, 100));
    await expect(screen.queryByText("Saves your changes")).not.toBeInTheDocument();
  },
};

type Shortcut = { id: string, keys: string };

const shortcutTooltip = createTooltipHandle<Shortcut>();

const HandleDemo = () => (
  <div className="flex gap-2">
    {[{ id: "copy", keys: "Ctrl+C" }, { id: "paste", keys: "Ctrl+V" }].map(shortcut => (
      <BaseTooltip.Trigger
        key={shortcut.id}
        id={`shortcut-${shortcut.id}`}
        handle={shortcutTooltip}
        payload={shortcut}
        delay={0}
        render={<Button />}
      >
        {shortcut.id}
      </BaseTooltip.Trigger>
    ))}
    <Button onClick={() => shortcutTooltip.open("shortcut-paste")}>Show from code</Button>
    <BaseTooltip.Root handle={shortcutTooltip}>
      {({ payload }) => payload && (
        <BaseTooltip.Popup className={popupStyles} sideOffset={8}>
          <BaseTooltip.Viewport>{payload.keys}</BaseTooltip.Viewport>
          <BaseTooltip.Arrow className={arrowStyles} />
        </BaseTooltip.Popup>
      )}
    </BaseTooltip.Root>
  </div>
);

// One tooltip for many triggers: triggers pass a `payload`, the tooltip's children get it
export const DetachedTriggers: Story = {
  render: () => <HandleDemo />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.hover(canvas.getByRole("button", { name: "copy" }));
    await screen.findByText("Ctrl+C");
    await expect(shortcutTooltip.isOpen).toBe(true);
    await userEvent.unhover(canvas.getByRole("button", { name: "copy" }));
    await closeTooltip("Ctrl+C");
    await expect(shortcutTooltip.isOpen).toBe(false);

    // `open(triggerId)` opens it on that trigger, `close()` closes it
    await userEvent.click(canvas.getByRole("button", { name: "Show from code" }));
    await screen.findByText("Ctrl+V");
    await expect(canvas.getByRole("button", { name: "paste" })).toHaveAttribute("data-popup-open");
    shortcutTooltip.close();
    await closeTooltip("Ctrl+V");
  },
};
