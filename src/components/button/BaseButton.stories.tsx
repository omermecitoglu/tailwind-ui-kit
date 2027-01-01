import { cn } from "cn";
import { expect, fn, waitFor } from "storybook/test";
import BaseForm from "../form/BaseForm";
import BaseInput from "../form/BaseInput";
import BaseButton, { type BaseButtonProps } from "./BaseButton";
import type { DistributiveOmit } from "../../utils/types";
import type { Meta, StoryObj } from "@storybook/react-vite";
import type { ComponentProps } from "react";

// Apps pass their own icons, e.g. from their icon library
const ThumbsUp = () => (
  <svg viewBox="0 0 24 24" className="size-5 fill-current" aria-hidden>
    <path
      d={[
        "M2 21h4V9H2v12zm20-11a2 2 0 0 0-2-2h-6.3l1-4.6v-.3c0-.4-.2-.8-.4-1.1L13.2 1 6.6 7.6",
        "c-.4.4-.6.9-.6 1.4v10c0 1.1.9 2 2 2h9c.8 0 1.5-.5 1.8-1.2l3-7.1c.1-.2.2-.5.2-.7v-2z",
      ].join("")}
    />
  </svg>
);

const Spinner = () => (
  <svg viewBox="0 0 24 24" className="size-5 animate-spin" aria-hidden data-testid="spinner">
    <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="3" strokeDasharray="42 100" />
  </svg>
);

const buttonStyles = cn([
  "bg-neutral-200",
  "text-neutral-900",
  "border",
  "border-neutral-300",
  "hover:bg-neutral-300",
  "focus-visible:outline-neutral-500",
  "data-disabled:bg-neutral-100",
  "data-disabled:text-neutral-400",
  "data-disabled:border-neutral-200",
  "data-pending:bg-neutral-200",
  "data-pending:text-neutral-900",
]);

const sizes = ["lg", "md", "sm", "xs"] as const;

const meta = {
  title: "Button/BaseButton",
  component: BaseButton,
  args: {
    children: "Button",
    className: buttonStyles,
    size: "md",
    pending: false,
    disabled: false,
    focusableWhenDisabled: false,
    spinner: <Spinner />,
    onClick: fn(),
  },
  argTypes: {
    size: { control: "inline-radio", options: sizes },
    spinner: { control: false },
    icon: { control: false },
  },
} satisfies Meta<typeof BaseButton>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas, userEvent, args }) => {
    const button = canvas.getByRole("button", { name: "Button" });
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledOnce();
    // The ripple must stay inside the button: its clipping layer is positioned by the button and fits in it
    const ripple = button.querySelector("span");
    await expect(ripple).toBeInTheDocument();
    const layer = ripple?.parentElement;
    await expect(layer?.offsetParent).toBe(button);
    const outer = button.getBoundingClientRect();
    const inner = layer?.getBoundingClientRect();
    await expect(inner?.left).toBeGreaterThanOrEqual(outer.left);
    await expect(inner?.top).toBeGreaterThanOrEqual(outer.top);
    await expect(inner?.right).toBeLessThanOrEqual(outer.right);
    await expect(inner?.bottom).toBeLessThanOrEqual(outer.bottom);
  },
};

export const Ripples: Story = {
  play: async ({ canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: "Button" });
    // Fast clicks get their own ripple each (ids used to collide within the same millisecond)
    await userEvent.click(button);
    // It animates with Tailwind utilities alone: inserted at its `starting:` scale, it transitions to full size
    const transitions = button.querySelector("span")?.getAnimations() as CSSTransition[] | undefined;
    await expect(transitions?.map(t => t.transitionProperty)).toContain("scale");
    await userEvent.click(button);
    await userEvent.click(button);
    await expect(button.querySelectorAll("span")).toHaveLength(3);
    await waitFor(() => expect(button.querySelectorAll("span")).toHaveLength(0), { timeout: 2000 });
  },
};

export const RippleCoverage: Story = {
  args: { children: "A wide button with a long label" },
  play: async ({ canvas }) => {
    const button = canvas.getByRole("button");
    const rect = button.getBoundingClientRect();
    // A click near a corner must still reach the farthest corner when the ripple is fully grown
    button.dispatchEvent(new MouseEvent("click", { bubbles: true, detail: 1, clientX: rect.left + 2, clientY: rect.top + 2 }));
    const ripple = await waitFor(() => {
      const span = button.querySelector("span");
      if (!span) throw new Error("no ripple");
      return span;
    });
    ripple.getAnimations().forEach(animation => animation.finish());
    const circle = ripple.getBoundingClientRect();
    const radius = circle.width / 2;
    const distance = Math.hypot(rect.right - (circle.left + radius), rect.bottom - (circle.top + radius));
    await expect(distance).toBeLessThanOrEqual(radius);
  },
};

export const RipplesWithReducedMotion: Story = {
  play: async ({ canvas, userEvent, args }) => {
    // The hook renders no ripples at all when the user prefers reduced motion
    const matchMedia = window.matchMedia;
    window.matchMedia = query => ({ media: query, matches: query === "(prefers-reduced-motion: reduce)" }) as MediaQueryList;
    try {
      const button = canvas.getByRole("button", { name: "Button" });
      await userEvent.click(button);
      await expect(args.onClick).toHaveBeenCalledOnce();
      await expect(button.querySelector("span")).not.toBeInTheDocument();
    } finally {
      window.matchMedia = matchMedia;
    }
  },
};

export const Pending: Story = {
  args: { pending: true, children: "Pending" },
  play: async ({ canvas, userEvent, args }) => {
    const button = canvas.getByRole("button", { name: "Pending" });
    await expect(button).toHaveAttribute("aria-busy", "true");
    await expect(button).toHaveAttribute("data-pending");
    await expect(canvas.getByTestId("spinner")).toBeInTheDocument();
    await expect(button).toHaveTextContent("Pending"); // the spinner is added next to the text
    await userEvent.click(button);
    await expect(args.onClick).not.toHaveBeenCalled();
    button.focus();
    await expect(button).toHaveFocus(); // still focusable
  },
};

export const PendingWithoutSpinner: Story = {
  args: { pending: true, spinner: undefined, children: "Pending" },
  play: async ({ canvas }) => {
    await expect(canvas.queryByTestId("spinner")).not.toBeInTheDocument();
    await expect(canvas.getByRole("button", { name: "Pending" })).toHaveAttribute("data-pending");
  },
};

export const Disabled: Story = {
  args: { disabled: true, children: "Disabled" },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Disabled" }));
    await expect(args.onClick).not.toHaveBeenCalled();
  },
};

export const FocusableWhenDisabled: Story = {
  args: { disabled: true, focusableWhenDisabled: true, children: "Focusable When Disabled" },
};

export const IconOnly: Story = {
  args: { "icon": <ThumbsUp />, "aria-label": "Like", "children": undefined },
  play: async ({ canvas }) => {
    const { width, height } = canvas.getByRole("button", { name: "Like" }).getBoundingClientRect();
    await expect(width).toBe(height);
  },
};

export const IconOnlyPending: Story = {
  args: { "icon": <ThumbsUp />, "aria-label": "Like", "pending": true, "children": undefined },
  play: async ({ canvas }) => {
    const button = canvas.getByRole("button", { name: "Like" });
    // The spinner replaces the icon
    await expect(button.querySelectorAll("svg")).toHaveLength(1);
    await expect(canvas.getByTestId("spinner")).toBeInTheDocument();
  },
};

export const WithIcon: Story = {
  args: {
    icon: <ThumbsUp />,
    children: "With an Icon",
  },
};

export const WithIconPending: Story = {
  args: {
    icon: <ThumbsUp />,
    pending: true,
    children: "With an Icon",
  },
  play: async ({ canvas }) => {
    const button = canvas.getByRole("button", { name: "With an Icon" });
    // The spinner replaces the icon, keeping the label
    await expect(button.querySelectorAll("svg")).toHaveLength(1);
    await expect(canvas.getByTestId("spinner")).toBeInTheDocument();
    await expect(button).toHaveTextContent("With an Icon");
  },
};

const slowAction = async () => {
  await new Promise(resolve => {
    setTimeout(resolve, 500);
  });
  return { status: "success" as const, data: undefined };
};

export const SubmittingForm: Story = {
  render: args => (
    <BaseForm action={slowAction}>
      <BaseButton {...args} type="submit">Save</BaseButton>
    </BaseForm>
  ),
  play: async ({ canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: "Save" });
    await userEvent.click(button);
    // A submit button is pending while its form submits: spinner, aria-busy, and focus stays on it
    await waitFor(() => expect(button).toHaveAttribute("aria-busy", "true"));
    await expect(canvas.getByTestId("spinner")).toBeInTheDocument();
    await expect(button).toHaveFocus();
    await waitFor(() => expect(button).not.toHaveAttribute("aria-busy"), { timeout: 2000 });
    await expect(button).toHaveFocus();
  },
};

export const AllVariants: Story = {
  render: args => (
    <div className="flex flex-col gap-4">
      {sizes.map(size => (
        <div key={size} className="flex gap-4">
          <BaseButton {...args} size={size}>{size.toUpperCase()}</BaseButton>
          <BaseButton {...args} size={size} pending>Pending</BaseButton>
          <BaseButton {...args} size={size} disabled>Disabled</BaseButton>
          <BaseButton {...args} size={size} disabled focusableWhenDisabled>Focusable When Disabled</BaseButton>
          <BaseButton {...args} size={size} icon={<ThumbsUp />} aria-label="Like">{undefined}</BaseButton>
          <BaseButton {...args} size={size} icon={<ThumbsUp />} aria-label="Like" pending>{undefined}</BaseButton>
          <div className="grid w-60">
            <BaseButton {...args} size={size}>Wide</BaseButton>
          </div>
          <div className="grid w-60">
            <BaseButton {...args} size={size} icon={<ThumbsUp />}>
              Wide with an Icon
            </BaseButton>
          </div>
        </div>
      ))}
    </div>
  ),
};

export const BesideInput: Story = {
  render: args => (
    <div className="flex flex-col gap-4">
      {sizes.map(size => (
        <div key={size} className="flex items-center gap-2">
          <BaseInput size={size} aria-label={`Amount ${size}`} placeholder="Amount" className="border border-neutral-300" />
          <BaseButton {...args} size={size}>{`Add ${size}`}</BaseButton>
        </div>
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    // Buttons and inputs of the same size line up in a row (#190)
    for (const size of sizes) {
      const input = canvas.getByRole("textbox", { name: `Amount ${size}` });
      const button = canvas.getByRole("button", { name: `Add ${size}` });
      await expect(button.getBoundingClientRect().height).toBe(input.getBoundingClientRect().height);
    }
  },
};

// An app's themed wrapper. `DistributiveOmit` omits from each half of the props union (text / icon-only),
// so an icon-only button still needs its `aria-label` (#142)
const ThemedButton = ({ className, ...props }: DistributiveOmit<BaseButtonProps, "spinner">) => (
  <BaseButton {...props} spinner={<Spinner />} className={cn(buttonStyles, className)} />
);

// A wrapper of the app's wrapper keeps the union too (#164)
const SaveButton = (props: DistributiveOmit<ComponentProps<typeof ThemedButton>, "type">) => (
  <ThemedButton {...props} type="submit" />
);

export const ThemedWrapper: Story = {
  render: () => (
    <div className="flex gap-2">
      <ThemedButton pending>Save</ThemedButton>
      <ThemedButton icon={<ThumbsUp />} aria-label="Like" />
      {/* @ts-expect-error -- an icon-only button needs an `aria-label` */}
      <ThemedButton icon={<ThumbsUp />} />
      <SaveButton icon={<ThumbsUp />} aria-label="Save draft" />
      {/* @ts-expect-error -- a wrapper of the wrapper still needs an `aria-label` */}
      <SaveButton icon={<ThumbsUp />} />
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("button", { name: "Save" })).toContainElement(canvas.getByTestId("spinner"));
    await expect(canvas.getByRole("button", { name: "Like" })).toBeInTheDocument();
    await expect(canvas.getByRole("button", { name: "Save draft" })).toHaveAttribute("type", "submit");
  },
};

// The outline appears in its own color at once, instead of fading from the text color (#197)
export const FocusOutline: Story = {
  args: { className: "focus-visible:outline-amber-400" },
  play: async ({ canvas }) => {
    const element = canvas.getByRole("button");
    await expect(getComputedStyle(element).outlineColor).toBe(getComputedStyle(element).color);
    element.focus();
    const { outlineWidth, outlineColor } = getComputedStyle(element);
    await expect(outlineWidth).toBe("2px");
    await expect(outlineColor).not.toBe(getComputedStyle(element).color);
    await expect(element.getAnimations()).toHaveLength(0);
  },
};
