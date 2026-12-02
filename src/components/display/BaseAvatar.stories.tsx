import { expect, fn, waitFor } from "storybook/test";
import * as BaseAvatar from "./BaseAvatar";
import type { Meta, StoryObj } from "@storybook/react-vite";

// A neutral, Bootstrap-like look, the way an app themes the avatar in its own wrapper
const rootStyles = "bg-neutral-200 text-neutral-700 font-medium ring-2 ring-white";
const fallbackStyles = "uppercase";

// Inline images, so the stories and their tests work offline
const photoSvg = [
  "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'>",
  "<rect width='40' height='40' fill='#0d6efd'/>",
  "<circle cx='20' cy='16' r='7' fill='#fff'/>",
  "<path d='M6 40a14 14 0 0 1 28 0' fill='#fff'/>",
  "</svg>",
].join("");
const photo = `data:image/svg+xml,${encodeURIComponent(photoSvg)}`;
const brokenPhoto = "data:image/png;base64,broken";

const meta = {
  title: "Display/BaseAvatar",
  component: BaseAvatar.Root,
  args: {
    className: rootStyles,
  },
  render: args => (
    <BaseAvatar.Root {...args}>
      <BaseAvatar.Image src={photo} alt="Jane Doe" />
      <BaseAvatar.Fallback className={fallbackStyles}>JD</BaseAvatar.Fallback>
    </BaseAvatar.Root>
  ),
} satisfies Meta<typeof BaseAvatar.Root>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    const image = await canvas.findByRole("img", { name: "Jane Doe" });
    await expect(image).toHaveClass("size-full", "object-cover");
    await expect(image.parentElement?.tagName).toBe("SPAN");
    await expect(image.parentElement).toHaveClass("size-10", "rounded-full", rootStyles);
    // The fallback leaves once the image has loaded
    await waitFor(() => expect(canvas.queryByText("JD")).not.toBeInTheDocument());
  },
};

export const Fallback: Story = {
  render: args => (
    <BaseAvatar.Root {...args}>
      <BaseAvatar.Fallback className={fallbackStyles}>jd</BaseAvatar.Fallback>
    </BaseAvatar.Root>
  ),
  play: async ({ canvas }) => {
    const fallback = canvas.getByText("jd");
    await expect(fallback).toBeVisible();
    await expect(fallback).toHaveClass("flex", "size-full", "items-center", "justify-center", fallbackStyles);
  },
};

const onLoadingStatusChange = fn();

// A broken image never mounts, so the fallback stays
export const BrokenImage: Story = {
  render: args => (
    <BaseAvatar.Root {...args}>
      <BaseAvatar.Image src={brokenPhoto} alt="Jane Doe" onLoadingStatusChange={onLoadingStatusChange} />
      <BaseAvatar.Fallback className={fallbackStyles}>JD</BaseAvatar.Fallback>
    </BaseAvatar.Root>
  ),
  play: async ({ canvas }) => {
    await waitFor(() => expect(onLoadingStatusChange).toHaveBeenLastCalledWith("error"));
    await expect(canvas.queryByRole("img")).not.toBeInTheDocument();
    await expect(canvas.getByText("JD")).toBeVisible();
  },
};

// `keepMounted` keeps the `<img>` in the DOM and marks a failed load with `data-error`
export const KeepMounted: Story = {
  render: args => (
    <BaseAvatar.Root {...args}>
      <BaseAvatar.Image src={brokenPhoto} alt="Jane Doe" keepMounted className="data-error:hidden" />
      <BaseAvatar.Fallback className={fallbackStyles}>JD</BaseAvatar.Fallback>
    </BaseAvatar.Root>
  ),
  play: async ({ canvasElement, canvas }) => {
    const image = canvasElement.querySelector("img")!;
    await expect(image).toBeInTheDocument();
    await waitFor(() => expect(image).toHaveAttribute("data-error"));
    await expect(canvas.getByText("JD")).toBeVisible();
  },
};

export const Sizes: Story = {
  render: args => (
    <div className="flex items-center gap-3">
      {(["lg", "md", "sm", "xs"] as const).map(size => (
        <BaseAvatar.Root {...args} key={size} size={size} data-testid={size}>
          <BaseAvatar.Fallback className={fallbackStyles}>{size}</BaseAvatar.Fallback>
        </BaseAvatar.Root>
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByTestId("lg")).toHaveClass("size-12", "text-lg");
    await expect(canvas.getByTestId("md")).toHaveClass("size-10", "text-base");
    await expect(canvas.getByTestId("sm")).toHaveClass("size-8", "text-sm");
    await expect(canvas.getByTestId("xs")).toHaveClass("size-6", "text-xs");
  },
};

// A square avatar: the consumer's `className` wins over the default shape
export const Square: Story = {
  args: {
    className: `${rootStyles} rounded-md`,
  },
  play: async ({ canvas }) => {
    const avatar = (await canvas.findByRole("img", { name: "Jane Doe" })).parentElement!;
    await expect(avatar).toHaveClass("rounded-md");
    await expect(avatar).not.toHaveClass("rounded-full");
  },
};

// The avatar's state reaches `render` functions
export const RenderFunction: Story = {
  render: args => (
    <BaseAvatar.Root
      {...args}
      render={(props, state) => <span {...props} data-testid="avatar" data-status={state.imageLoadingStatus} />}
    >
      <BaseAvatar.Image src={photo} alt="Jane Doe" />
      <BaseAvatar.Fallback className={fallbackStyles}>JD</BaseAvatar.Fallback>
    </BaseAvatar.Root>
  ),
  play: async ({ canvas }) => {
    await waitFor(() => expect(canvas.getByTestId("avatar")).toHaveAttribute("data-status", "loaded"));
  },
};
