import { cn } from "cn";
import { useState } from "react";
import { expect, fn, screen, waitFor } from "storybook/test";
import { z } from "zod";
import BaseButton from "../button/BaseButton";
import BaseForm from "./BaseForm";
import BaseFormField from "./BaseFormField";
import BaseInput from "./BaseInput";
import * as BaseSelect from "./BaseSelect";
import type { FormAction, FormActionState } from "@omer-x/next-form-actions";
import type { Meta, StoryObj } from "@storybook/react-vite";

// A neutral, Bootstrap-like look, the way an app themes the select in its own wrapper
const triggerStyles = cn(
  "w-full border border-neutral-300 bg-white text-neutral-900",
  "focus-visible:border-blue-400 focus-visible:outline-blue-200 data-invalid:border-red-500",
  "data-disabled:opacity-50",
);
const valueStyles = "data-placeholder:text-neutral-500";
const popupStyles = "rounded-md border border-neutral-200 bg-white py-1 text-sm text-neutral-900 shadow-lg";
const positioner = <div className="z-50" />;
const itemStyles = cn(
  "py-1.5 pr-4 pl-2 data-highlighted:bg-blue-600 data-highlighted:text-white",
  "data-disabled:opacity-50",
);
const labelStyles = "text-sm font-medium text-neutral-700";

// Icons are your own: the kit bundles none
const chevron = <BaseSelect.Icon className="text-neutral-500">▾</BaseSelect.Icon>;
const check = <BaseSelect.ItemIndicator keepMounted className="w-4 not-data-selected:invisible"><span aria-hidden>✓</span></BaseSelect.ItemIndicator>;

const fruits = {
  apple: "Apple",
  banana: "Banana",
  cherry: "Cherry",
  grape: "Grape",
  mango: "Mango",
  orange: "Orange",
};

const fruitItems = Object.entries(fruits).map(([value, label]) => (
  <BaseSelect.Item key={value} value={value} className={itemStyles}>
    {check}
    <BaseSelect.ItemText>{label}</BaseSelect.ItemText>
  </BaseSelect.Item>
));

const meta = {
  title: "Form/BaseSelect",
  component: BaseSelect.Root,
  args: {
    onValueChange: fn(),
    onOpenChange: fn(),
  },
  render: args => (
    <div className="flex w-64 flex-col gap-1">
      <BaseSelect.Root {...args} items={fruits}>
        <BaseSelect.Label className={labelStyles}>Fruit</BaseSelect.Label>
        <BaseSelect.Trigger className={triggerStyles}>
          <BaseSelect.Value placeholder="Pick a fruit" className={valueStyles} />
          {chevron}
        </BaseSelect.Trigger>
        <BaseSelect.Popup className={popupStyles} renderPositioner={positioner}>
          <BaseSelect.List>{fruitItems}</BaseSelect.List>
        </BaseSelect.Popup>
      </BaseSelect.Root>
    </div>
  ),
} satisfies Meta<typeof BaseSelect.Root<string>>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ args, canvas, userEvent }) => {
    // `Label` names the trigger
    const trigger = canvas.getByRole("combobox", { name: "Fruit" });
    await expect(trigger).toHaveTextContent("Pick a fruit");
    await expect(trigger).toHaveAttribute("data-placeholder");
    await expect(trigger).toHaveStyle({ cursor: "pointer" });

    await userEvent.click(trigger);
    // The popup fades in from `opacity: 0`, so visibility is only reached after the transition
    await waitFor(() => expect(screen.getByRole("listbox")).toBeVisible());
    const options = screen.getAllByRole("option");
    await expect(options).toHaveLength(Object.keys(fruits).length);
    for (const [index, label] of Object.values(fruits).entries()) {
      await expect(options[index]).toHaveAccessibleName(label);
    }
    await expect(trigger).toHaveAttribute("data-popup-open");
    // Callbacks get the DOM event, not Base UI's event details (#55)
    await expect(args.onOpenChange).toHaveBeenCalledWith(true, expect.any(Event));

    await userEvent.click(screen.getByRole("option", { name: "Mango" }));
    await expect(args.onValueChange).toHaveBeenLastCalledWith("mango", expect.any(Event));
    // `items` gives the label of the selected value
    await expect(trigger).toHaveTextContent("Mango");
    await expect(trigger).not.toHaveAttribute("data-placeholder");
    await waitFor(() => expect(screen.queryByRole("listbox")).not.toBeInTheDocument());
  },
};

export const Keyboard: Story = {
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("combobox", { name: "Fruit" });
    trigger.focus();
    await userEvent.keyboard("{ArrowDown}");
    await screen.findByRole("listbox");
    await userEvent.keyboard("{ArrowDown}{ArrowDown}");
    await waitFor(() => expect(screen.getByRole("option", { name: "Cherry" })).toHaveAttribute("data-highlighted"));
    await userEvent.keyboard("{Enter}");
    await expect(trigger).toHaveTextContent("Cherry");

    // The selected item is marked when the popup opens again
    await userEvent.keyboard("{ArrowDown}");
    await waitFor(() => expect(screen.getByRole("option", { name: "Cherry" })).toHaveAttribute("data-selected"));
    await expect(screen.getByRole("option", { name: "Cherry" })).toHaveAttribute("aria-selected", "true");
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("listbox")).not.toBeInTheDocument());
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
    defaultValue: "banana",
  },
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("combobox", { name: "Fruit" });
    await expect(trigger).toHaveTextContent("Banana");
    await expect(trigger).toHaveAttribute("data-disabled");
    await expect(trigger).toHaveStyle({ cursor: "default" });
    await userEvent.click(trigger);
    await expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
  },
};

const food = [
  { label: "Fruits", items: [{ value: "apple", label: "Apple" }, { value: "banana", label: "Banana" }] },
  { label: "Vegetables", items: [{ value: "carrot", label: "Carrot" }, { value: "celery", label: "Celery" }] },
];

// Groups with labels and a separator, placed below the trigger instead of over it
export const Groups: Story = {
  render: args => (
    <div className="w-64">
      <BaseSelect.Root {...args} items={food}>
        <BaseSelect.Trigger aria-label="Food" className={triggerStyles}>
          <BaseSelect.Value placeholder="Pick some food" className={valueStyles} />
          {chevron}
        </BaseSelect.Trigger>
        <BaseSelect.Popup alignItemWithTrigger={false} sideOffset={4} className={popupStyles} renderPositioner={positioner}>
          <BaseSelect.List>
            {food.map((group, index) => (
              <BaseSelect.Group key={group.label}>
                {index > 0 && <BaseSelect.Separator className="my-1 h-px bg-neutral-200" />}
                <BaseSelect.GroupLabel className="px-2 py-1 text-xs font-semibold text-neutral-500 uppercase">
                  {group.label}
                </BaseSelect.GroupLabel>
                {group.items.map(item => (
                  <BaseSelect.Item key={item.value} value={item.value} className={itemStyles}>
                    {check}
                    <BaseSelect.ItemText>{item.label}</BaseSelect.ItemText>
                  </BaseSelect.Item>
                ))}
              </BaseSelect.Group>
            ))}
          </BaseSelect.List>
        </BaseSelect.Popup>
      </BaseSelect.Root>
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("combobox", { name: "Food" });
    await userEvent.click(trigger);
    await waitFor(() => expect(screen.getByRole("listbox")).toBeVisible());
    // Placed beside the trigger, so it has a real side
    await expect(screen.getByRole("listbox").closest("[data-side]")).toHaveAttribute("data-side", "bottom");
    // Each group is named by its label and holds its own items
    const vegetables = screen.getByRole("group", { name: "Vegetables" });
    await expect(vegetables).toContainElement(screen.getByRole("option", { name: "Carrot" }));
    // A listbox can't hold separators, so the separator is `role="presentation"`
    await expect(screen.getByRole("listbox").querySelector("[data-orientation=horizontal]")).toBeInTheDocument();

    await userEvent.click(screen.getByRole("option", { name: "Celery" }));
    // Grouped `items` give the label of the selected value too
    await expect(trigger).toHaveTextContent("Celery");
  },
};

// `multiple` keeps the popup open and the value is an array; `Value` renders it with a function
export const Multiple: Story = {
  render: args => (
    <div className="w-64">
      <BaseSelect.Root<string, true> onOpenChange={args.onOpenChange} multiple items={fruits} defaultValue={["apple"]}>
        <BaseSelect.Trigger aria-label="Fruits" className={triggerStyles}>
          <BaseSelect.Value placeholder="Pick fruits" className={valueStyles}>
            {(values: string[]) => values.map(value => fruits[value as keyof typeof fruits]).join(", ")}
          </BaseSelect.Value>
          {chevron}
        </BaseSelect.Trigger>
        <BaseSelect.Popup alignItemWithTrigger={false} sideOffset={4} className={popupStyles} renderPositioner={positioner}>
          <BaseSelect.List>{fruitItems}</BaseSelect.List>
        </BaseSelect.Popup>
      </BaseSelect.Root>
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("combobox", { name: "Fruits" });
    await expect(trigger).toHaveTextContent("Apple");

    await userEvent.click(trigger);
    await waitFor(() => expect(screen.getByRole("listbox")).toBeVisible());
    await userEvent.click(screen.getByRole("option", { name: "Grape" }));
    await userEvent.click(screen.getByRole("option", { name: "Apple" }));
    await userEvent.click(screen.getByRole("option", { name: "Cherry" }));
    await expect(screen.getByRole("listbox")).toBeInTheDocument();
    await expect(trigger).toHaveTextContent("Grape, Cherry");
  },
};

const numbers = Array.from({ length: 30 }, (_, index) => `Item ${index + 1}`);

// The scroll arrows show while the list can scroll their way. Their content is yours.
export const ScrollArrows: Story = {
  render: args => (
    <div className="w-64">
      <BaseSelect.Root {...args}>
        <BaseSelect.Trigger aria-label="Number" className={triggerStyles}>
          <BaseSelect.Value placeholder="Pick a number" className={valueStyles} />
          {chevron}
        </BaseSelect.Trigger>
        <BaseSelect.Popup alignItemWithTrigger={false} sideOffset={4} className={popupStyles} renderPositioner={positioner}>
          <BaseSelect.ScrollUpArrow data-testid="scroll-up" className="h-5 bg-white text-xs">▴</BaseSelect.ScrollUpArrow>
          <BaseSelect.List className="max-h-40">
            {numbers.map(number => (
              <BaseSelect.Item key={number} value={number} className={itemStyles}>
                <BaseSelect.ItemText>{number}</BaseSelect.ItemText>
              </BaseSelect.Item>
            ))}
          </BaseSelect.List>
          <BaseSelect.ScrollDownArrow data-testid="scroll-down" className="h-5 bg-white text-xs">▾</BaseSelect.ScrollDownArrow>
        </BaseSelect.Popup>
      </BaseSelect.Root>
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("combobox", { name: "Number" }));
    const list = await screen.findByRole("listbox");
    await waitFor(() => expect(screen.getByTestId("scroll-down")).toHaveTextContent("▾"));
    await expect(screen.queryByTestId("scroll-up")).not.toBeInTheDocument();

    list.scrollTop = list.scrollHeight;
    await waitFor(() => expect(screen.getByTestId("scroll-up")).toBeInTheDocument());
    await waitFor(() => expect(screen.queryByTestId("scroll-down")).not.toBeInTheDocument());
  },
};

const sizes = ["lg", "md", "sm", "xs"] as const;

// The trigger shares `BaseInput`'s sizes, so both line up in a form
export const Sizes: Story = {
  render: args => (
    <div className="flex w-96 flex-col gap-2">
      {sizes.map(size => (
        <div key={size} className="flex gap-2">
          <BaseInput size={size} aria-label={`Input ${size}`} placeholder={size} className={triggerStyles} />
          <BaseSelect.Root {...args} items={fruits}>
            <BaseSelect.Trigger size={size} aria-label={`Select ${size}`} className={triggerStyles}>
              <BaseSelect.Value placeholder={size} className={valueStyles} />
              {chevron}
            </BaseSelect.Trigger>
          </BaseSelect.Root>
        </div>
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    for (const size of sizes) {
      const input = canvas.getByRole("textbox", { name: `Input ${size}` });
      const select = canvas.getByRole("combobox", { name: `Select ${size}` });
      await expect(select.offsetHeight).toBe(input.offsetHeight);
    }
  },
};

const wait = (ms: number) => new Promise(resolve => {
  setTimeout(resolve, ms);
});

type Saved = { sent: string };

// Stands in for a server action. "Orange" passes the browser and fails on the server.
const saveFruit: FormAction<Saved> = async (_state, formData): Promise<FormActionState<Saved>> => {
  await wait(100);
  if (formData.get("fruit") === "orange") {
    return { status: "failure", fieldErrors: { fruit: [{ code: "Oranges are out of season" }] } };
  }
  const sent = [...formData.entries()].map(([key, value]) => `${key}=${String(value)}`).join(",");
  return { status: "success", data: { sent } };
};

const FruitForm = (args: Story["args"]) => {
  const [log, setLog] = useState<string[]>([]);
  return (
    <div className="flex w-64 flex-col gap-3">
      <BaseForm
        action={saveFruit}
        formatMessage={code => (code === "valueMissing" ? "Pick one" : code)}
        onlyDirty
        defaultValues={{ fruit: "apple", color: "" }}
        onResult={result => {
          setLog(entries => [...entries, result.status === "success" ? `sent: ${result.data.sent}` : result.status]);
        }}
        className="flex flex-col gap-3"
      >
        <BaseFormField
          name="fruit"
          label="Fruit"
          schema={z.string().min(1)}
          renderErrors={<p className="text-sm text-red-600" />}
        >
          {constraints => (
            <BaseSelect.Root {...args} items={fruits} defaultValue="apple" required={constraints.required}>
              <BaseSelect.Trigger className={triggerStyles}>
                <BaseSelect.Value className={valueStyles} />
                {chevron}
              </BaseSelect.Trigger>
              <BaseSelect.Popup className={popupStyles} renderPositioner={positioner}>
                <BaseSelect.List>{fruitItems}</BaseSelect.List>
              </BaseSelect.Popup>
            </BaseSelect.Root>
          )}
        </BaseFormField>
        <BaseFormField
          name="color"
          label="Color"
          schema={z.string().min(1)}
          renderErrors={<p className="text-sm text-red-600" />}
        >
          {constraints => (
            <BaseSelect.Root<string> items={{ red: "Red", green: "Green" }} required={constraints.required}>
              <BaseSelect.Trigger className={triggerStyles}>
                <BaseSelect.Value placeholder="Pick a color" className={valueStyles} />
                {chevron}
              </BaseSelect.Trigger>
              <BaseSelect.Popup className={popupStyles} renderPositioner={positioner}>
                <BaseSelect.List>
                  <BaseSelect.Item value="red" className={itemStyles}>
                    <BaseSelect.ItemText>Red</BaseSelect.ItemText>
                  </BaseSelect.Item>
                  <BaseSelect.Item value="green" className={itemStyles}>
                    <BaseSelect.ItemText>Green</BaseSelect.ItemText>
                  </BaseSelect.Item>
                </BaseSelect.List>
              </BaseSelect.Popup>
            </BaseSelect.Root>
          )}
        </BaseFormField>
        <BaseButton type="submit" className="bg-neutral-200 data-pending:opacity-50">Save</BaseButton>
      </BaseForm>
      <ol className="text-sm text-neutral-500" aria-label="onResult calls">
        {log.map((entry, index) => <li key={index}>{entry}</li>)}
      </ol>
    </div>
  );
};

type UserEvent = Parameters<NonNullable<Story["play"]>>[0]["userEvent"];

const choose = async (userEvent: UserEvent, trigger: HTMLElement, option: string) => {
  await userEvent.click(trigger);
  await waitFor(() => expect(screen.getByRole("listbox")).toBeVisible());
  await userEvent.click(screen.getByRole("option", { name: option }));
  await waitFor(() => expect(screen.queryByRole("listbox")).not.toBeInTheDocument());
};

// Inside `BaseFormField` (through its `children`): the field's name, label, validation and server errors apply
export const InForm: Story = {
  render: args => <FruitForm {...args} />,
  play: async ({ canvas, userEvent }) => {
    const fruit = canvas.getByRole("combobox", { name: "Fruit" });
    const color = canvas.getByRole("combobox", { name: "Color" });
    const save = canvas.getByRole("button", { name: "Save" });
    const log = canvas.getByRole("list", { name: "onResult calls" });

    // `required` from the schema blocks a submit without a color in the browser
    await userEvent.click(save);
    await expect(await canvas.findByText("Pick one")).toBeVisible();
    await expect(color).toHaveAttribute("data-invalid");
    await expect(log.children).toHaveLength(0);

    // `onlyDirty`: the unchanged fruit isn't sent
    await choose(userEvent, color, "Red");
    await userEvent.click(save);
    await waitFor(() => expect(log.lastElementChild).toHaveTextContent(/^sent: color=red$/));

    // Server errors show under the field
    await choose(userEvent, fruit, "Orange");
    await userEvent.click(save);
    await expect(await canvas.findByText("Oranges are out of season")).toBeVisible();
    await expect(fruit).toHaveAttribute("data-invalid");

    await choose(userEvent, fruit, "Mango");
    await userEvent.click(save);
    await waitFor(() => expect(log.lastElementChild).toHaveTextContent("sent: fruit=mango,color=red"));
    // The form isn't reset after the submit (#4): the selects keep their values
    await expect(fruit).toHaveTextContent("Mango");
    await expect(color).toHaveTextContent("Red");
  },
};
