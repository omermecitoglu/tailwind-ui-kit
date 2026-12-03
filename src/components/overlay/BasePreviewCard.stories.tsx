import { cn } from "cn";
import { type ComponentProps } from "react";
import { expect, fn, screen, waitFor } from "storybook/test";
import BaseButton from "../button/BaseButton";
import * as BasePreviewCard from "./BasePreviewCard";
import createPreviewCardHandle from "./createPreviewCardHandle";
import type { Meta, StoryObj } from "@storybook/react-vite";

// A neutral, Bootstrap-like look, the way an app themes the preview card in its own wrapper
const linkStyles = cn(
  "text-blue-700 underline underline-offset-2 hover:text-blue-900",
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500",
  "dark:text-blue-400 dark:hover:text-blue-300",
);
const buttonStyles = cn(
  "border border-neutral-300 bg-neutral-200 text-neutral-900",
  "hover:bg-neutral-300 focus-visible:outline-neutral-500",
);
const popupStyles = cn(
  "w-64 rounded-md border border-neutral-300 bg-white p-4 text-sm text-neutral-900 shadow-lg",
  "dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-100",
);
const arrowStyles = cn(
  "size-3 rotate-45 border-neutral-300 bg-white dark:border-neutral-700 dark:bg-neutral-900",
  "data-[side=bottom]:-top-1.5 data-[side=bottom]:border-t data-[side=bottom]:border-l",
  "data-[side=top]:-bottom-1.5 data-[side=top]:border-r data-[side=top]:border-b",
  "data-[side=left]:-right-1.5 data-[side=left]:border-t data-[side=left]:border-r",
  "data-[side=right]:-left-1.5 data-[side=right]:border-b data-[side=right]:border-l",
);
const titleStyles = "mb-1 font-semibold";
const descriptionStyles = "text-neutral-600 dark:text-neutral-400";

const Button = (props: ComponentProps<typeof BaseButton>) => (
  <BaseButton {...props} className={props.className ?? buttonStyles} />
);

// Stands in for a router's link component (e.g. Next.js `Link`)
const RouterLink = ({ children, ...props }: ComponentProps<"a">) => <a {...props} data-router-link="">{children}</a>;

const closePreviewCard = async (text: string) => {
  await waitFor(() => expect(screen.queryByText(text)).not.toBeInTheDocument());
};

const meta = {
  title: "Overlay/BasePreviewCard",
  component: BasePreviewCard.Root,
  args: {
    onOpenChange: fn(),
  },
  render: args => (
    <p className="p-8 text-sm">
      {"The "}
      <BasePreviewCard.Root {...args}>
        <BasePreviewCard.Trigger href="#typography" className={linkStyles} delay={0} closeDelay={0}>
          typography
        </BasePreviewCard.Trigger>
        <BasePreviewCard.Popup className={popupStyles} sideOffset={8}>
          <BasePreviewCard.Arrow className={arrowStyles} />
          <p className={titleStyles}>Typography</p>
          <p className={descriptionStyles}>The art of arranging type to make written language legible.</p>
        </BasePreviewCard.Popup>
      </BasePreviewCard.Root>
      {" of a page sets its tone."}
    </p>
  ),
} satisfies Meta<typeof BasePreviewCard.Root>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("link", { name: "typography" });
    await expect(trigger).toHaveAttribute("href", "#typography");
    await userEvent.hover(trigger);
    const title = await screen.findByText("Typography");
    const popup = title.parentElement!;
    await waitFor(() => expect(popup).toBeVisible());
    await expect(popup).toHaveAttribute("data-side", "bottom");
    await expect(popup).toHaveAttribute("data-open");
    await expect(popup.querySelector("[data-side]")).toHaveAttribute("data-side", "bottom");
    await expect(trigger).toHaveAttribute("data-popup-open");
    // `onOpenChange` gets the DOM event, not Base UI's event details (#55)
    await expect(args.onOpenChange).toHaveBeenCalledWith(true, expect.any(Event), expect.any(Element));

    await userEvent.unhover(trigger);
    await closePreviewCard("Typography");
    await expect(trigger).not.toHaveAttribute("data-popup-open");
  },
};

// Keyboard users get the preview on focus, and Escape closes it without moving focus
export const KeyboardFocus: Story = {
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("link", { name: "typography" });
    await userEvent.tab();
    await expect(trigger).toHaveFocus();
    await screen.findByText("Typography");
    await userEvent.keyboard("{Escape}");
    await closePreviewCard("Typography");
    await expect(trigger).toHaveFocus();
  },
};

// The trigger is a link, so `render` swaps in the app's router link
export const RouterLinkTrigger: Story = {
  render: () => (
    <BasePreviewCard.Root>
      <BasePreviewCard.Trigger render={<RouterLink href="/users/ada" />} className={linkStyles} delay={0} closeDelay={0}>
        Ada Lovelace
      </BasePreviewCard.Trigger>
      <BasePreviewCard.Popup className={popupStyles} sideOffset={8}>
        <p className={titleStyles}>Ada Lovelace</p>
        <p className={descriptionStyles}>Mathematician</p>
      </BasePreviewCard.Popup>
    </BasePreviewCard.Root>
  ),
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("link", { name: "Ada Lovelace" });
    await expect(trigger).toHaveAttribute("data-router-link");
    await expect(trigger).toHaveAttribute("href", "/users/ada");
    await expect(trigger).toHaveClass("underline");
    await userEvent.hover(trigger);
    await screen.findByText("Mathematician");
    await userEvent.unhover(trigger);
    await closePreviewCard("Mathematician");
  },
};

// A backdrop behind the popup, styled through `renderBackdrop`
export const Backdrop: Story = {
  render: () => (
    <BasePreviewCard.Root>
      <BasePreviewCard.Trigger href="#kerning" className={linkStyles} delay={0} closeDelay={0}>
        kerning
      </BasePreviewCard.Trigger>
      <BasePreviewCard.Popup
        className={popupStyles}
        sideOffset={8}
        backdrop
        renderBackdrop={<div data-testid="backdrop" className="pointer-events-none bg-black/10" />}
      >
        <p className={descriptionStyles}>The space between pairs of letters.</p>
      </BasePreviewCard.Popup>
    </BasePreviewCard.Root>
  ),
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("link", { name: "kerning" });
    await userEvent.hover(trigger);
    await screen.findByText("The space between pairs of letters.");
    // The kit's layout and the backdrop's own classes are merged
    await expect(screen.getByTestId("backdrop")).toHaveClass("fixed", "inset-0", "bg-black/10");
    await userEvent.unhover(trigger);
    await closePreviewCard("The space between pairs of letters.");
    await waitFor(() => expect(screen.queryByTestId("backdrop")).not.toBeInTheDocument());
  },
};

type Article = { id: string, title: string, summary: string };

const articlePreview = createPreviewCardHandle<Article>();

const articles: Article[] = [
  { id: "kerning", title: "Kerning", summary: "The space between pairs of letters." },
  { id: "leading", title: "Leading", summary: "The space between lines of text." },
];

const HandleDemo = () => (
  <div className="flex items-center gap-4 text-sm">
    {articles.map(article => (
      <BasePreviewCard.Trigger
        key={article.id}
        id={`article-${article.id}`}
        href={`#${article.id}`}
        handle={articlePreview}
        payload={article}
        className={linkStyles}
        delay={0}
        closeDelay={0}
      >
        {article.title}
      </BasePreviewCard.Trigger>
    ))}
    <Button onClick={() => articlePreview.open("article-leading")}>Show from code</Button>
    <BasePreviewCard.Root handle={articlePreview}>
      {({ payload }) => payload && (
        <BasePreviewCard.Popup className={popupStyles} sideOffset={8}>
          <BasePreviewCard.Arrow className={arrowStyles} />
          <BasePreviewCard.Viewport>
            <p className={titleStyles}>{payload.title}</p>
            <p className={descriptionStyles}>{payload.summary}</p>
          </BasePreviewCard.Viewport>
        </BasePreviewCard.Popup>
      )}
    </BasePreviewCard.Root>
  </div>
);

// One preview card for many links: triggers pass a `payload`, the preview card's children get it
export const DetachedTriggers: Story = {
  render: () => <HandleDemo />,
  play: async ({ canvas, userEvent }) => {
    const kerning = canvas.getByRole("link", { name: "Kerning" });
    await userEvent.hover(kerning);
    await screen.findByText("The space between pairs of letters.");
    await expect(articlePreview.isOpen).toBe(true);
    await userEvent.unhover(kerning);
    await closePreviewCard("The space between pairs of letters.");
    await expect(articlePreview.isOpen).toBe(false);

    // `open(triggerId)` opens it on that trigger, `close()` closes it
    await userEvent.click(canvas.getByRole("button", { name: "Show from code" }));
    await screen.findByText("The space between lines of text.");
    await expect(canvas.getByRole("link", { name: "Leading" })).toHaveAttribute("data-popup-open");
    articlePreview.close();
    await closePreviewCard("The space between lines of text.");
  },
};
