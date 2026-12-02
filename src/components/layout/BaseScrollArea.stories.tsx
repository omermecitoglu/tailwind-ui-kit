import { useRef } from "react";
import { expect, fireEvent, userEvent, waitFor } from "storybook/test";
import BaseScrollArea from "./BaseScrollArea";
import type { Meta, StoryObj } from "@storybook/react-vite";

// A neutral, Bootstrap-like look, the way an app themes the scroll area in its own wrapper
const rootStyles = "h-48 w-72 rounded border border-neutral-300 bg-white text-sm text-neutral-800";
const contentStyles = "p-3";
const scrollbarStyles = "m-0.5 rounded-full";
const thumbStyles = "bg-neutral-400 hover:bg-neutral-500";
const cornerStyles = "bg-neutral-100";

const paragraphs = Array.from({ length: 12 }, (_, index) => (
  <p key={index} className="mb-3 last:mb-0">
    {`Paragraph ${index + 1}. A native scroll container keeps wheel, touch and keyboard scrolling, `}
    while the scrollbars are plain elements you can style.
  </p>
));

const meta = {
  title: "Layout/BaseScrollArea",
  component: BaseScrollArea,
  args: {
    className: rootStyles,
    contentClassName: contentStyles,
    scrollbarClassName: scrollbarStyles,
    thumbClassName: thumbStyles,
    cornerClassName: cornerStyles,
    children: paragraphs,
  },
} satisfies Meta<typeof BaseScrollArea>;

export default meta;

type Story = StoryObj<typeof meta>;

function getParts(canvasElement: HTMLElement) {
  const root = canvasElement.querySelector<HTMLElement>(".border-neutral-300")!;
  return {
    root,
    viewport: root.firstElementChild as HTMLElement,
    scrollbar: (orientation: string) => (
      root.querySelector<HTMLElement>(`[data-orientation="${orientation}"]:not(.bg-neutral-400)`)
    ),
    thumb: (orientation: string) => root.querySelector<HTMLElement>(`.bg-neutral-400[data-orientation="${orientation}"]`),
  };
}

// Tall content scrolls in the viewport, with a vertical scrollbar whose thumb shows the visible share
export const Default: Story = {
  play: async ({ canvasElement }) => {
    const { root, viewport, scrollbar, thumb } = getParts(canvasElement);
    await waitFor(() => expect(root).toHaveAttribute("data-has-overflow-y"));
    await expect(root).not.toHaveAttribute("data-has-overflow-x");
    await expect(root).toHaveAttribute("data-overflow-y-end");
    await expect(root).not.toHaveAttribute("data-overflow-y-start");
    await expect(scrollbar("horizontal")).not.toBeInTheDocument();
    const bar = scrollbar("vertical")!;
    await expect(bar.getBoundingClientRect().width).toBe(10);
    const barHeight = bar.getBoundingClientRect().height;
    await waitFor(() => expect(thumb("vertical")!.getBoundingClientRect().height).toBeLessThan(barHeight));
    await expect(thumb("vertical")!.getBoundingClientRect().width).toBe(10);

    viewport.scrollTop = viewport.scrollHeight;
    fireEvent.scroll(viewport);
    await waitFor(() => expect(root).toHaveAttribute("data-overflow-y-start"));
    await waitFor(() => expect(root).not.toHaveAttribute("data-overflow-y-end"));
  },
};

// Content that fits renders no scrollbar, unless `keepScrollbarsMounted`
export const ShortContent: Story = {
  args: { children: <p>Nothing to scroll.</p> },
  render: args => (
    <div className="flex gap-4">
      <BaseScrollArea {...args} />
      <BaseScrollArea {...args} className={`${rootStyles} kept`} keepScrollbarsMounted />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const [root, kept] = canvasElement.querySelectorAll<HTMLElement>(".border-neutral-300");
    await expect(root).not.toHaveAttribute("data-has-overflow-y");
    await expect(root.querySelector("[data-orientation]")).not.toBeInTheDocument();
    await expect(kept.querySelector("[data-orientation=vertical]")).toBeInTheDocument();
  },
};

// `scrollbars="both"` scrolls wide content too, and fills the corner where the scrollbars meet
export const BothAxes: Story = {
  args: {
    scrollbars: "both",
    contentClassName: `${contentStyles} w-[40rem]`,
  },
  play: async ({ canvasElement }) => {
    const { root, scrollbar } = getParts(canvasElement);
    await waitFor(() => expect(root).toHaveAttribute("data-has-overflow-x"));
    await expect(root).toHaveAttribute("data-has-overflow-y");
    await expect(scrollbar("vertical")).toBeInTheDocument();
    await expect(scrollbar("horizontal")!.getBoundingClientRect().height).toBe(10);
    await waitFor(() => expect(root.querySelector(`.${cornerStyles}`)).toBeInTheDocument());
    await expect(root.querySelector(`.${cornerStyles}`)).toHaveAttribute("aria-hidden", "true");
  },
};

// A maximum height instead of a height: short content stays short, long content scrolls
export const MaxHeight: Story = {
  args: { className: rootStyles.replace("h-48", "max-h-48") },
  play: async ({ canvasElement }) => {
    const { root, viewport } = getParts(canvasElement);
    await expect(root.getBoundingClientRect().height).toBeLessThanOrEqual(192);
    await waitFor(() => expect(root).toHaveAttribute("data-has-overflow-y"));
    await expect(viewport.scrollHeight).toBeGreaterThan(viewport.clientHeight);
  },
};

// `size` sets the scrollbars' thickness
export const Sizes: Story = {
  render: args => (
    <div className="flex gap-4">
      {(["lg", "md", "sm", "xs"] as const).map(size => (
        <BaseScrollArea key={size} {...args} size={size} className={`${rootStyles} w-40`} />
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const roots = [...canvasElement.querySelectorAll<HTMLElement>(".border-neutral-300")];
    await waitFor(() => expect(roots.every(root => root.querySelector("[data-orientation=vertical]"))).toBe(true));
    const widths = roots.map(root => root.querySelector("[data-orientation=vertical]")!.getBoundingClientRect().width);
    await expect(widths).toEqual([12, 10, 8, 6]);
  },
};

// Hidden until the pointer is over the area or it scrolls, through `data-hovering` and `data-scrolling`
export const FadingScrollbars: Story = {
  args: {
    scrollbarClassName: `${scrollbarStyles} opacity-0 transition-opacity data-hovering:opacity-100 data-scrolling:opacity-100`,
  },
  play: async ({ canvasElement }) => {
    const { root, scrollbar } = getParts(canvasElement);
    await waitFor(() => expect(scrollbar("vertical")).toBeInTheDocument());
    await expect(scrollbar("vertical")).not.toHaveAttribute("data-hovering");
    await userEvent.hover(root);
    await waitFor(() => expect(scrollbar("vertical")).toHaveAttribute("data-hovering"));
  },
};

// Edge fades built from `data-overflow-*` attributes on the root, hiding where there is nothing more to scroll
export const EdgeFades: Story = {
  args: {
    className: [
      rootStyles,
      "before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:z-10 before:h-8",
      "before:bg-linear-to-b before:from-white before:opacity-0 before:transition-opacity",
      "data-overflow-y-start:before:opacity-100",
      "after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:z-10 after:h-8",
      "after:bg-linear-to-t after:from-white after:opacity-0 after:transition-opacity",
      "data-overflow-y-end:after:opacity-100",
    ].join(" "),
  },
  play: async ({ canvasElement }) => {
    const { root } = getParts(canvasElement);
    await waitFor(() => expect(root).toHaveAttribute("data-overflow-y-end"));
    await expect(getComputedStyle(root, "::before").opacity).toBe("0");
  },
};

const ScrollToBottom = (args: Story["args"]) => {
  const viewportRef = useRef<HTMLDivElement>(null);
  return (
    <div className="flex flex-col items-start gap-2">
      <BaseScrollArea {...args} viewportRef={viewportRef} />
      <button
        type="button"
        className="rounded bg-blue-600 px-3 py-1 text-sm text-white"
        onClick={() => viewportRef.current?.scrollTo({ top: viewportRef.current.scrollHeight })}
      >
        Scroll to bottom
      </button>
    </div>
  );
};

// `viewportRef` reaches the element that scrolls, e.g. to scroll from code
export const ScrollFromCode: Story = {
  render: args => <ScrollToBottom {...args} />,
  play: async ({ canvas, canvasElement }) => {
    const { root, viewport } = getParts(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Scroll to bottom" }));
    const bottom = viewport.scrollHeight - viewport.clientHeight;
    await waitFor(() => expect(viewport.scrollTop).toBeGreaterThanOrEqual(bottom - 1));
    await waitFor(() => expect(root).not.toHaveAttribute("data-overflow-y-end"));
  },
};

// The parts lay out a scroll area by hand, here with a thin thumb centered in a wider scrollbar
export const Composed: Story = {
  render: () => (
    <BaseScrollArea.Root className={rootStyles}>
      <BaseScrollArea.Viewport>
        <BaseScrollArea.Content className={contentStyles}>{paragraphs}</BaseScrollArea.Content>
      </BaseScrollArea.Viewport>
      <BaseScrollArea.Scrollbar className="items-center py-1">
        <BaseScrollArea.Thumb className="w-1 bg-neutral-400" />
      </BaseScrollArea.Scrollbar>
    </BaseScrollArea.Root>
  ),
  play: async ({ canvasElement }) => {
    const { root } = getParts(canvasElement);
    await waitFor(() => expect(root.querySelector(".w-1")).toBeInTheDocument());
    const bar = root.querySelector<HTMLElement>("[data-orientation=vertical]")!;
    const thumb = root.querySelector<HTMLElement>(".w-1")!;
    await expect(thumb.getBoundingClientRect().width).toBe(4);
    await expect(thumb.getBoundingClientRect().left - bar.getBoundingClientRect().left).toBe(3);
  },
};
