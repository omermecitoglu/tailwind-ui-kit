import { cn } from "cn";
import { type ReactNode, useRef } from "react";
import { expect, fn, screen, waitFor, within } from "storybook/test";
import BaseButton from "../button/BaseButton";
import BaseToastProvider from "../providers/BaseToastProvider";
import BaseToast from "./BaseToast";
import createToastManager from "./createToastManager";
import useToast from "./useToast";
import type { ToastOptions } from "./toastTypes";
import type { Meta, StoryObj } from "@storybook/react-vite";

// A neutral, Bootstrap-like look, the way an app themes toasts in its own wrapper
const buttonStyles = cn(
  "border border-neutral-300 bg-neutral-200 text-neutral-900",
  "hover:bg-neutral-300 focus-visible:outline-neutral-500",
);
const toastStyles = cn(
  "rounded-md border border-neutral-200 bg-white bg-clip-padding p-4 text-sm text-neutral-900 shadow-lg",
  "data-[type=success]:border-green-300 data-[type=success]:bg-green-50",
  "data-[type=warning]:border-yellow-300 data-[type=warning]:bg-yellow-50",
  "data-[type=error]:border-red-300 data-[type=error]:bg-red-50",
);
const actionStyles = "mt-2 rounded border border-neutral-300 bg-neutral-100 px-2 py-1 text-xs hover:bg-neutral-200";
const closeStyles = "absolute top-2 right-2 size-6 rounded text-neutral-500 hover:bg-neutral-100";

const Button = (props: Parameters<typeof BaseButton>[0]) => <BaseButton {...props} className={buttonStyles} />;

// The app's themed viewport: one per provider, rendering every toast with the same parts
const Toasts = () => (
  <BaseToast.Viewport>
    {toast => (
      <BaseToast toast={toast} className={toastStyles}>
        <BaseToast.Content className="pr-6">
          <BaseToast.Title className="font-semibold" />
          <BaseToast.Description className="text-neutral-600" />
          <BaseToast.Action className={actionStyles} />
          <BaseToast.Close aria-label="Close" className={closeStyles}>✕</BaseToast.Close>
        </BaseToast.Content>
      </BaseToast>
    )}
  </BaseToast.Viewport>
);

const AddButton = ({ options, children }: { options: ToastOptions, children: ReactNode }) => {
  const { add } = useToast();
  return <Button onClick={() => add(options)}>{children}</Button>;
};

type DemoProps = {
  options: ToastOptions,
  timeout?: number,
  limit?: number,
};

const ToastDemo = ({ options, timeout, limit }: DemoProps) => (
  <BaseToastProvider timeout={timeout} limit={limit}>
    <AddButton options={options}>Show toast</AddButton>
    <Toasts />
  </BaseToastProvider>
);

const meta = {
  title: "Feedback/BaseToast",
  component: ToastDemo,
  args: {
    options: { title: "Saved", description: "Your changes were saved." },
  },
} satisfies Meta<typeof ToastDemo>;

export default meta;

type Story = StoryObj<typeof meta>;

const toastNamed = (name: string) => screen.findByRole("dialog", { name });

const toastClosed = async (name: string) => {
  await waitFor(() => expect(screen.queryByRole("dialog", { name })).not.toBeInTheDocument());
};

// `useToast().add` shows a toast in the viewport; its close button removes it
export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Show toast" }));
    const toast = await toastNamed("Saved");
    await expect(toast).toHaveAccessibleDescription("Your changes were saved.");
    await expect(screen.getByRole("region", { name: "Notifications" })).toContainElement(toast);

    // The close button is `aria-hidden` until the stack is expanded or focused, so it has no accessible name yet
    await userEvent.click(within(toast).getByLabelText("Close"));
    await toastClosed("Saved");
  },
};

// `type` is set as `data-type` on the toast and its parts, so apps style message types with data attributes
export const Types: Story = {
  render: () => (
    <BaseToastProvider timeout={0}>
      <div className="flex gap-2">
        {(["success", "warning", "error"] as const).map(type => (
          <AddButton key={type} options={{ type, title: `A ${type}`, description: "Something happened." }}>{type}</AddButton>
        ))}
      </div>
      <Toasts />
    </BaseToastProvider>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "error" }));
    const toast = await toastNamed("A error");
    await expect(toast).toHaveAttribute("data-type", "error");
    await expect(within(toast).getByText("A error")).toHaveAttribute("data-type", "error");
  },
};

const onUndo = fn();

// `actionProps` fill `BaseToast.Action`; without them it renders nothing
export const WithAction: Story = {
  args: {
    timeout: 0,
    options: {
      title: "Message archived",
      actionProps: { children: "Undo", onClick: onUndo },
    },
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Show toast" }));
    const toast = await toastNamed("Message archived");
    await userEvent.click(within(toast).getByRole("button", { name: "Undo" }));
    await expect(onUndo).toHaveBeenCalled();
  },
};

// The toast closes by itself after `timeout` milliseconds
export const Timeout: Story = {
  args: { timeout: 300 },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Show toast" }));
    await toastNamed("Saved");
    await toastClosed("Saved");
  },
};

// Toasts over the provider's `limit` get `data-limited`, which the kit hides
export const Limit: Story = {
  args: { limit: 1, timeout: 0 },
  render: args => (
    <BaseToastProvider limit={args.limit} timeout={args.timeout}>
      <AddButton options={{ title: "First" }}>First</AddButton>
      <AddButton options={{ title: "Second" }}>Second</AddButton>
      <Toasts />
    </BaseToastProvider>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "First" }));
    const first = await toastNamed("First");
    await userEvent.click(canvas.getByRole("button", { name: "Second" }));
    await toastNamed("Second");
    await waitFor(() => expect(first).toHaveAttribute("data-limited"));
  },
};

const PromiseButton = () => {
  const { promise } = useToast();
  const run = () => promise(new Promise<string>(resolve => setTimeout(() => resolve("report.pdf"), 300)), {
    loading: { title: "Uploading…" },
    success: file => ({ title: "Uploaded", description: `${file} is ready.`, type: "success" }),
    error: "Upload failed.",
  });
  return <Button onClick={run}>Upload</Button>;
};

// `promise` shows a loading toast that turns into a success (or error) toast
export const PromiseToast: Story = {
  render: () => (
    <BaseToastProvider>
      <PromiseButton />
      <Toasts />
    </BaseToastProvider>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Upload" }));
    await toastNamed("Uploading…");
    const toast = await toastNamed("Uploaded");
    await expect(toast).toHaveAccessibleDescription("report.pdf is ready.");
    await expect(toast).toHaveAttribute("data-type", "success");
  },
};

const UpdateButtons = () => {
  const { add, update } = useToast();
  const id = useRef<string>(null);
  const addDraft = () => {
    id.current = add({ title: "Draft", timeout: 0 });
  };
  return (
    <div className="flex gap-2">
      <Button onClick={addDraft}>Add</Button>
      <Button onClick={() => update(id.current!, { title: "Published" })}>Update</Button>
    </div>
  );
};

// `update` changes a toast in place
export const Update: Story = {
  render: () => (
    <BaseToastProvider>
      <UpdateButtons />
      <Toasts />
    </BaseToastProvider>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Add" }));
    await toastNamed("Draft");
    await userEvent.click(canvas.getByRole("button", { name: "Update" }));
    await toastNamed("Published");
    await expect(screen.queryByRole("dialog", { name: "Draft" })).not.toBeInTheDocument();
  },
};

// A manager made with `createToastManager()` shows toasts from outside React
const manager = createToastManager();

export const Manager: Story = {
  render: () => (
    <BaseToastProvider manager={manager} timeout={0}>
      <Button onClick={() => manager.add({ title: "From a manager" })}>Show toast</Button>
      <Toasts />
    </BaseToastProvider>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Show toast" }));
    await toastNamed("From a manager");
    manager.close();
    await toastClosed("From a manager");
  },
};

const AnchoredButton = () => {
  const { add } = useToast();
  const button = useRef<HTMLButtonElement>(null);
  return (
    <Button
      ref={button}
      onClick={() => add({ title: "Copied", positionerProps: { anchor: button.current, side: "top", sideOffset: 8 } })}
    >
      Copy
    </Button>
  );
};

// A toast with `positionerProps.anchor` is placed against that element; `BaseToast.Arrow` points at it
export const Anchored: Story = {
  render: () => (
    <BaseToastProvider timeout={0}>
      <div className="pt-24">
        <AnchoredButton />
      </div>
      <BaseToast.Viewport>
        {toast => (
          <BaseToast toast={toast} positionerClassName="anchored-positioner" className="rounded bg-neutral-900 px-2 py-1 text-xs text-white">
            <BaseToast.Arrow className="data-[side=top]:-bottom-1 size-2 rotate-45 bg-neutral-900" />
            <BaseToast.Title />
          </BaseToast>
        )}
      </BaseToast.Viewport>
    </BaseToastProvider>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Copy" }));
    const toast = await toastNamed("Copied");
    const positioner = toast.parentElement!;
    await expect(positioner).toHaveClass("anchored-positioner");
    await expect(positioner).toHaveAttribute("data-side", "top");
    // Anchored toasts don't stack, so they don't get the stacking classes
    await expect(toast).not.toHaveClass("absolute");
  },
};
