import { cn } from "cn";
import { useState } from "react";
import { expect, fn, screen, waitFor } from "storybook/test";
import { z } from "zod";
import BaseButton from "../button/BaseButton";
import * as BaseAutocomplete from "./BaseAutocomplete";
import BaseForm from "./BaseForm";
import BaseFormField from "./BaseFormField";
import BaseInput from "./BaseInput";
import useAutocompleteFilter from "./useAutocompleteFilter";
import type { FormAction, FormActionState } from "@omer-x/next-form-actions";
import type { Meta, StoryObj } from "@storybook/react-vite";

// A neutral, Bootstrap-like look, the way an app themes the autocomplete in its own wrapper
const inputStyles = cn(
  "w-full border border-neutral-300 bg-white text-neutral-900",
  "focus:border-blue-400 focus:outline-blue-200 data-invalid:border-red-500",
);
const popupStyles = "rounded-md border border-neutral-200 bg-white py-1 text-sm text-neutral-900 shadow-lg";
const positioner = <div className="z-50" />;
const itemStyles = "px-3 py-1.5 data-highlighted:bg-blue-600 data-highlighted:text-white";
const emptyStyles = "px-3 text-neutral-500 not-empty:py-1.5";
const iconButtonStyles = "flex size-6 items-center justify-center rounded text-neutral-500 hover:bg-neutral-100";

const fruits = ["Apple", "Banana", "Cherry", "Grape", "Mango", "Orange"];

const meta = {
  title: "Form/BaseAutocomplete",
  component: BaseAutocomplete.Root,
  args: {
    onValueChange: fn(),
    onOpenChange: fn(),
  },
  render: args => (
    <div className="w-64">
      <BaseAutocomplete.Root {...args} items={fruits}>
        <BaseAutocomplete.Input aria-label="Fruit" placeholder="Search fruits" className={inputStyles} />
        <BaseAutocomplete.Popup className={popupStyles} sideOffset={4} renderPositioner={positioner}>
          <BaseAutocomplete.Empty className={emptyStyles}>No fruits found</BaseAutocomplete.Empty>
          <BaseAutocomplete.List>
            {(fruit: string) => (
              <BaseAutocomplete.Item key={fruit} value={fruit} className={itemStyles}>
                {fruit}
              </BaseAutocomplete.Item>
            )}
          </BaseAutocomplete.List>
        </BaseAutocomplete.Popup>
      </BaseAutocomplete.Root>
    </div>
  ),
} satisfies Meta<typeof BaseAutocomplete.Root<string>>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("combobox", { name: "Fruit" });
    await userEvent.type(input, "an");
    await waitFor(() => expect(screen.getAllByRole("option").map(option => option.textContent))
      .toEqual(["Banana", "Mango", "Orange"]));
    // The popup fades in from `opacity: 0`, so visibility is only reached after the transition
    await waitFor(() => expect(screen.getByRole("listbox")).toBeVisible());
    // Callbacks get the DOM event, not Base UI's event details (#55)
    await expect(args.onValueChange).toHaveBeenLastCalledWith("an", expect.any(Event));
    await expect(args.onOpenChange).toHaveBeenCalledWith(true, expect.any(Event));

    await userEvent.click(screen.getByRole("option", { name: "Mango" }));
    await expect(input).toHaveValue("Mango");
    await waitFor(() => expect(screen.queryByRole("listbox")).not.toBeInTheDocument());
  },
};

export const Keyboard: Story = {
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole("combobox", { name: "Fruit" });
    await userEvent.type(input, "ch");
    await screen.findByRole("option", { name: "Cherry" });
    await userEvent.keyboard("{ArrowDown}");
    await expect(screen.getByRole("option", { name: "Cherry" })).toHaveAttribute("data-highlighted");
    await userEvent.keyboard("{Enter}");
    await expect(input).toHaveValue("Cherry");
  },
};

export const Empty: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole("combobox", { name: "Fruit" }), "xyz");
    await waitFor(() => expect(screen.getByText("No fruits found")).toBeVisible());
    await expect(screen.queryAllByRole("option")).toHaveLength(0);
  },
};

// `InputGroup` holds a trigger and a clear button. Icons are your own: the kit bundles none.
export const TriggerAndClear: Story = {
  render: args => (
    <div className="w-64">
      <BaseAutocomplete.Root {...args} items={fruits}>
        <BaseAutocomplete.InputGroup>
          <BaseAutocomplete.Input aria-label="Fruit" placeholder="Search fruits" className={cn(inputStyles, "pr-16")} />
          <div className="absolute right-1.5 flex items-center gap-0.5">
            <BaseAutocomplete.Clear aria-label="Clear" className={iconButtonStyles}>×</BaseAutocomplete.Clear>
            <BaseAutocomplete.Trigger aria-label="Show fruits" className={iconButtonStyles}>
              <BaseAutocomplete.Icon>▾</BaseAutocomplete.Icon>
            </BaseAutocomplete.Trigger>
          </div>
        </BaseAutocomplete.InputGroup>
        <BaseAutocomplete.Popup className={popupStyles} sideOffset={4} renderPositioner={positioner}>
          <BaseAutocomplete.List>
            {(fruit: string) => (
              <BaseAutocomplete.Item key={fruit} value={fruit} className={itemStyles}>
                {fruit}
              </BaseAutocomplete.Item>
            )}
          </BaseAutocomplete.List>
        </BaseAutocomplete.Popup>
      </BaseAutocomplete.Root>
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole("combobox", { name: "Fruit" });
    await userEvent.click(canvas.getByRole("button", { name: "Show fruits" }));
    await waitFor(() => expect(screen.getAllByRole("option")).toHaveLength(fruits.length));
    await userEvent.click(screen.getByRole("option", { name: "Grape" }));
    await expect(input).toHaveValue("Grape");

    await userEvent.click(canvas.getByRole("button", { name: "Clear" }));
    await expect(input).toHaveValue("");
    await waitFor(() => expect(canvas.queryByRole("button", { name: "Clear" })).not.toBeInTheDocument());
  },
};

const groups = [
  { label: "Fruits", items: ["Apple", "Banana", "Cherry"] },
  { label: "Vegetables", items: ["Carrot", "Celery", "Potato"] },
];

type Group = typeof groups[number];

// Grouped `items`: `List` renders each group, `Collection` renders the group's filtered items
export const Groups: Story = {
  render: args => (
    <div className="w-64">
      <BaseAutocomplete.Root {...args} items={groups}>
        <BaseAutocomplete.Input aria-label="Food" placeholder="Search food" className={inputStyles} />
        <BaseAutocomplete.Popup className={popupStyles} sideOffset={4} renderPositioner={positioner}>
          <BaseAutocomplete.List>
            {(group: Group) => (
              <BaseAutocomplete.Group key={group.label} items={group.items} className="group/food">
                <BaseAutocomplete.GroupLabel className="px-3 py-1 text-xs font-semibold text-neutral-500 uppercase">
                  {group.label}
                </BaseAutocomplete.GroupLabel>
                <BaseAutocomplete.Collection>
                  {(item: string) => (
                    <BaseAutocomplete.Item key={item} value={item} className={itemStyles}>
                      {item}
                    </BaseAutocomplete.Item>
                  )}
                </BaseAutocomplete.Collection>
                <BaseAutocomplete.Separator className="my-1 h-px bg-neutral-200 group-last/food:hidden" />
              </BaseAutocomplete.Group>
            )}
          </BaseAutocomplete.List>
        </BaseAutocomplete.Popup>
      </BaseAutocomplete.Root>
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole("combobox", { name: "Food" }), "c");
    await waitFor(() => expect(screen.getAllByRole("option").map(option => option.textContent))
      .toEqual(["Cherry", "Carrot", "Celery"]));
    // Each group is named by its label and holds its own filtered items
    const fruitGroup = screen.getByRole("group", { name: "Fruits" });
    const vegetableGroup = screen.getByRole("group", { name: "Vegetables" });
    await expect(fruitGroup).toContainElement(screen.getByRole("option", { name: "Cherry" }));
    await expect(vegetableGroup).toContainElement(screen.getByRole("option", { name: "Carrot" }));
  },
};

// `useAutocompleteFilter` gives locale-aware matchers for the `filter` prop
const StartsWith = (args: Story["args"]) => {
  const filter = useAutocompleteFilter();
  return (
    <div className="w-64">
      <BaseAutocomplete.Root {...args} items={fruits} filter={filter.startsWith}>
        <BaseAutocomplete.Input aria-label="Fruit" placeholder="Starts with…" className={inputStyles} />
        <BaseAutocomplete.Popup className={popupStyles} sideOffset={4} renderPositioner={positioner}>
          <BaseAutocomplete.List>
            {(fruit: string) => (
              <BaseAutocomplete.Item key={fruit} value={fruit} className={itemStyles}>
                {fruit}
              </BaseAutocomplete.Item>
            )}
          </BaseAutocomplete.List>
        </BaseAutocomplete.Popup>
      </BaseAutocomplete.Root>
    </div>
  );
};

export const Filter: Story = {
  render: args => <StartsWith {...args} />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole("combobox", { name: "Fruit" }), "an");
    await waitFor(() => expect(screen.queryAllByRole("option")).toHaveLength(0));
    await userEvent.clear(canvas.getByRole("combobox", { name: "Fruit" }));
    await userEvent.type(canvas.getByRole("combobox", { name: "Fruit" }), "B");
    await waitFor(() => expect(screen.getAllByRole("option").map(option => option.textContent)).toEqual(["Banana"]));
  },
};

const sizes = ["lg", "md", "sm", "xs"] as const;

// The input shares `BaseInput`'s sizes, so both line up in a form
export const Sizes: Story = {
  render: args => (
    <div className="flex w-64 flex-col gap-2">
      {sizes.map(size => (
        <div key={size} className="flex gap-2">
          <BaseInput size={size} aria-label={`Input ${size}`} placeholder={size} className={inputStyles} />
          <BaseAutocomplete.Root {...args} items={fruits}>
            <BaseAutocomplete.Input size={size} aria-label={`Autocomplete ${size}`} placeholder={size} className={inputStyles} />
          </BaseAutocomplete.Root>
        </div>
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    for (const size of sizes) {
      const input = canvas.getByRole("textbox", { name: `Input ${size}` });
      const autocomplete = canvas.getByRole("combobox", { name: `Autocomplete ${size}` });
      await expect(autocomplete.offsetHeight).toBe(input.offsetHeight);
    }
  },
};

const wait = (ms: number) => new Promise(resolve => {
  setTimeout(resolve, ms);
});

type Saved = { sent: string };

// Stands in for a server action. "Durian" passes the browser and fails on the server.
const saveFruit: FormAction<Saved> = async (_state, formData): Promise<FormActionState<Saved>> => {
  await wait(100);
  if (formData.get("fruit") === "Durian") {
    return { status: "failure", fieldErrors: { fruit: [{ code: "Durian is out of season" }] } };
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
        formatMessage={code => (code === "valueMissing" ? "Pick a fruit" : code)}
        onlyDirty
        defaultValues={{ fruit: "Apple" }}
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
            <BaseAutocomplete.Root {...args} items={[...fruits, "Durian"]} defaultValue="Apple" required={constraints.required}>
              <BaseAutocomplete.Input className={inputStyles} />
              <BaseAutocomplete.Popup className={popupStyles} sideOffset={4} renderPositioner={positioner}>
                <BaseAutocomplete.List>
                  {(fruit: string) => (
                    <BaseAutocomplete.Item key={fruit} value={fruit} className={itemStyles}>
                      {fruit}
                    </BaseAutocomplete.Item>
                  )}
                </BaseAutocomplete.List>
              </BaseAutocomplete.Popup>
            </BaseAutocomplete.Root>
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

// Inside `BaseFormField` (through its `children`): the field's name, label, validation and server errors apply
export const InForm: Story = {
  render: args => <FruitForm {...args} />,
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole("combobox", { name: "Fruit" });
    const save = canvas.getByRole("button", { name: "Save" });
    const log = canvas.getByRole("list", { name: "onResult calls" });

    // `onlyDirty`: the unchanged default value isn't sent
    await userEvent.click(save);
    await waitFor(() => expect(log).toHaveTextContent("sent:"));
    await expect(log.lastElementChild).toHaveTextContent(/^sent:$/);

    // `required` from the schema blocks an empty submit in the browser
    await userEvent.clear(input);
    await userEvent.click(save);
    await expect(await canvas.findByText("Pick a fruit")).toBeVisible();
    await expect(log.children).toHaveLength(1);

    // Server errors show under the field
    await userEvent.type(input, "Durian");
    await userEvent.click(save);
    await expect(await canvas.findByText("Durian is out of season")).toBeVisible();
    await expect(input).toHaveAttribute("data-invalid");

    await userEvent.clear(input);
    await userEvent.type(input, "Mango");
    await userEvent.click(save);
    await waitFor(() => expect(log.lastElementChild).toHaveTextContent("sent: fruit=Mango"));
  },
};
