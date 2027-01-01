import { cn } from "cn";
import { useState } from "react";
import { type Mock, expect, fn, screen, waitFor } from "storybook/test";
import { z } from "zod";
import BaseButton from "../button/BaseButton";
import * as BaseCombobox from "./BaseCombobox";
import BaseForm from "./BaseForm";
import BaseFormField from "./BaseFormField";
import BaseInput from "./BaseInput";
import type { FormAction, FormActionState } from "@omer-x/next-form-actions";
import type { Meta, StoryObj } from "@storybook/react-vite";

// A neutral, Bootstrap-like look, the way an app themes the combobox in its own wrapper
const inputStyles = cn(
  "w-full border border-neutral-300 bg-white pr-16 text-neutral-900",
  "focus:border-blue-400 focus:outline-blue-200 data-invalid:border-red-500",
);
const popupStyles = "rounded-md border border-neutral-200 bg-white py-1 text-sm text-neutral-900 shadow-lg";
const positioner = <div className="z-50" />;
const itemStyles = "py-1.5 pr-3 pl-2 data-highlighted:bg-blue-600 data-highlighted:text-white";
const emptyStyles = "px-3 text-neutral-500 not-empty:py-1.5";
const iconButtonStyles = "flex size-6 items-center justify-center rounded text-neutral-500 hover:bg-neutral-100";
const groupLabelStyles = "px-3 py-1 text-xs font-semibold text-neutral-500 uppercase";

type Fruit = { id: number, name: string };

const fruits: Fruit[] = [
  { id: 1, name: "Apple" },
  { id: 2, name: "Banana" },
  { id: 3, name: "Cherry" },
  { id: 4, name: "Grape" },
  { id: 5, name: "Mango" },
  { id: 6, name: "Orange" },
];

const fruitProps = {
  itemToStringLabel: (fruit: Fruit) => fruit.name,
  itemToStringValue: (fruit: Fruit) => String(fruit.id),
  isItemEqualToValue: (a: Fruit, b: Fruit) => a.id === b.id,
};

const renderFruit = (fruit: Fruit) => (
  <BaseCombobox.Item key={fruit.id} value={fruit} className={itemStyles}>
    <BaseCombobox.ItemIndicator keepMounted className="w-4 not-data-selected:invisible" aria-hidden>
      ✓
    </BaseCombobox.ItemIndicator>
    {fruit.name}
  </BaseCombobox.Item>
);

const inputGroup = (label: string) => (
  <BaseCombobox.InputGroup>
    <BaseCombobox.Input aria-label={label} placeholder="e.g. Apple" className={inputStyles} />
    <div className="absolute right-1.5 flex items-center gap-0.5">
      <BaseCombobox.Clear aria-label="Clear" className={iconButtonStyles}>×</BaseCombobox.Clear>
      <BaseCombobox.Trigger aria-label="Open popup" className={iconButtonStyles}>
        <BaseCombobox.Icon>▾</BaseCombobox.Icon>
      </BaseCombobox.Trigger>
    </div>
  </BaseCombobox.InputGroup>
);

const meta = {
  title: "Form/BaseCombobox",
  component: BaseCombobox.Root,
  args: {
    onValueChange: fn(),
    onOpenChange: fn(),
  },
  render: args => (
    <div className="w-64">
      <BaseCombobox.Root {...args} {...fruitProps} items={fruits}>
        {inputGroup("Fruit")}
        <BaseCombobox.Popup className={popupStyles} sideOffset={4} renderPositioner={positioner}>
          <BaseCombobox.Empty className={emptyStyles}>No fruits found</BaseCombobox.Empty>
          <BaseCombobox.List>{renderFruit}</BaseCombobox.List>
        </BaseCombobox.Popup>
      </BaseCombobox.Root>
    </div>
  ),
} satisfies Meta<typeof BaseCombobox.Root<Fruit>>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("combobox", { name: "Fruit" });
    await userEvent.type(input, "an");
    await waitFor(() => expect(screen.getAllByRole("option").map(option => option.textContent))
      .toEqual(["✓Banana", "✓Mango", "✓Orange"]));
    await expect(args.onOpenChange).toHaveBeenCalledWith(true, expect.any(Event));

    await userEvent.click(screen.getByRole("option", { name: "Mango" }));
    // The value is the item itself, and the callback gets the DOM event (#55)
    await expect(args.onValueChange).toHaveBeenLastCalledWith(fruits[4], expect.any(Event));
    await expect(input).toHaveValue("Mango");
    await waitFor(() => expect(screen.queryByRole("listbox")).not.toBeInTheDocument());

    // The selected item is marked when the popup opens again
    await userEvent.click(canvas.getByRole("button", { name: "Open popup" }));
    await waitFor(() => expect(screen.getByRole("option", { name: "Mango" })).toHaveAttribute("data-selected"));
  },
};

export const Clear: Story = {
  args: { defaultValue: fruits[1] },
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("combobox", { name: "Fruit" });
    await expect(input).toHaveValue("Banana");
    const clear = canvas.getByRole("button", { name: "Clear" });
    await expect(clear).toHaveStyle({ cursor: "pointer" });
    await userEvent.click(clear);
    await expect(input).toHaveValue("");
    await expect(args.onValueChange).toHaveBeenLastCalledWith(null, expect.any(Event));
  },
};

export const Empty: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole("combobox", { name: "Fruit" }), "xyz");
    await waitFor(() => expect(screen.getByText("No fruits found")).toBeVisible());
    await expect(screen.queryAllByRole("option")).toHaveLength(0);
  },
};

type Food = { label: string, value: string };
type FoodGroup = { label: string, items: Food[] };

const foodGroups: FoodGroup[] = [
  { label: "Fruits", items: ["Apple", "Banana", "Cherry"].map(name => ({ label: name, value: name.toLowerCase() })) },
  { label: "Vegetables", items: ["Carrot", "Celery", "Potato"].map(name => ({ label: name, value: name.toLowerCase() })) },
];

const renderFoodGroup = (group: FoodGroup) => (
  <BaseCombobox.Group key={group.label} items={group.items} className="group/food">
    <BaseCombobox.GroupLabel className={groupLabelStyles}>{group.label}</BaseCombobox.GroupLabel>
    <BaseCombobox.Collection>
      {(food: Food) => (
        <BaseCombobox.Item key={food.value} value={food} className={itemStyles}>
          <span className="w-4" />
          {food.label}
        </BaseCombobox.Item>
      )}
    </BaseCombobox.Collection>
    <BaseCombobox.Separator className="my-1 h-px bg-neutral-200 group-last/food:hidden" />
  </BaseCombobox.Group>
);

// Grouped `items`: `List` renders each group, `Collection` renders the group's filtered items.
// `{ value, label }` items need no `itemToString*` props.
export const Groups: StoryObj<typeof BaseCombobox.Root<Food>> = {
  render: args => (
    <div className="w-64">
      <BaseCombobox.Root {...args} items={foodGroups}>
        {inputGroup("Food")}
        <BaseCombobox.Popup className={popupStyles} sideOffset={4} renderPositioner={positioner}>
          <BaseCombobox.List>{renderFoodGroup}</BaseCombobox.List>
        </BaseCombobox.Popup>
      </BaseCombobox.Root>
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole("combobox", { name: "Food" }), "c");
    await waitFor(() => expect(screen.getAllByRole("option").map(option => option.textContent))
      .toEqual(["Cherry", "Carrot", "Celery"]));
    await expect(screen.getByRole("group", { name: "Fruits" }))
      .toContainElement(screen.getByRole("option", { name: "Cherry" }));
    await expect(screen.getByRole("group", { name: "Vegetables" }))
      .toContainElement(screen.getByRole("option", { name: "Carrot" }));
  },
};

const createItem = (
  <BaseCombobox.CreateItem className={itemStyles}>
    {query => (
      <>
        <span className="w-4" aria-hidden>+</span>
        {`Create "${query}"`}
      </>
    )}
  </BaseCombobox.CreateItem>
);

// `onCreate` offers a "create" option while the text matches no item. The app adds the item and selects it.
const ScannedFruit = (args: Story["args"]) => {
  const [value, setValue] = useState<Fruit | null>(null);
  return (
    <div className="flex w-64 flex-col gap-2">
      <BaseCombobox.Root {...args} {...fruitProps} items={fruits} value={value} onValueChange={setValue}>
        {inputGroup("Fruit")}
        <BaseCombobox.Popup className={popupStyles} sideOffset={4} renderPositioner={positioner}>
          <BaseCombobox.List>{renderFruit}</BaseCombobox.List>
        </BaseCombobox.Popup>
      </BaseCombobox.Root>
      {/* Stands in for a barcode scanner: sets the value from code */}
      <BaseButton onClick={() => setValue(fruits[2])}>Scan a cherry</BaseButton>
      <BaseButton onClick={() => setValue(null)}>Reset</BaseButton>
    </div>
  );
};

// A controlled `value` set from code updates the input's text, with no `inputValue` of your own
export const ValueFromCode: Story = {
  render: args => <ScannedFruit {...args} />,
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole("combobox", { name: "Fruit" });
    await userEvent.click(canvas.getByRole("button", { name: "Scan a cherry" }));
    await waitFor(() => expect(input).toHaveValue("Cherry"));

    await userEvent.click(canvas.getByRole("button", { name: "Reset" }));
    await waitFor(() => expect(input).toHaveValue(""));

    // A half-typed query is replaced too
    await userEvent.type(input, "man");
    // The open popup hides the rest of the page from the accessibility tree, so find the button by its text
    await userEvent.click(canvas.getByText("Scan a cherry"));
    await waitFor(() => expect(input).toHaveValue("Cherry"));
  },
};

const CreatableFruits = (args: Story["args"]) => {
  const [items, setItems] = useState(fruits);
  const [value, setValue] = useState<Fruit | null>(null);
  return (
    <div className="w-64">
      <BaseCombobox.Root
        {...args}
        {...fruitProps}
        items={items}
        value={value}
        onValueChange={(fruit, event) => {
          setValue(fruit);
          args?.onValueChange?.(fruit, event);
        }}
        onCreate={name => {
          args?.onCreate?.(name);
          const fruit = { id: items.length + 1, name };
          setItems([...items, fruit]);
          setValue(fruit);
        }}
      >
        {inputGroup("Fruit")}
        <BaseCombobox.Popup className={popupStyles} sideOffset={4} renderPositioner={positioner}>
          <BaseCombobox.List createItem={createItem}>{renderFruit}</BaseCombobox.List>
        </BaseCombobox.Popup>
      </BaseCombobox.Root>
    </div>
  );
};

export const Creatable: Story = {
  args: { onCreate: fn() },
  render: args => <CreatableFruits {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("combobox", { name: "Fruit" });

    // An exact match (in any case) offers no "create" option
    await userEvent.type(input, "apple");
    await waitFor(() => expect(screen.getAllByRole("option").map(option => option.textContent)).toEqual(["✓Apple"]));

    await userEvent.clear(input);
    await userEvent.type(input, " Kiwi ");
    const create = await screen.findByRole("option", { name: "Create \"Kiwi\"" });
    // Clearing the input deselected; choosing "create" must not change the value
    const calls = (args.onValueChange as Mock).mock.calls.length;
    await userEvent.click(create);
    // The text is trimmed, and the "create" option never becomes the value
    await expect(args.onCreate).toHaveBeenCalledWith("Kiwi");
    await expect(args.onValueChange).toHaveBeenCalledTimes(calls);
    await waitFor(() => expect(input).toHaveValue("Kiwi"));

    // The app added and selected the new item
    await userEvent.click(canvas.getByRole("button", { name: "Open popup" }));
    await waitFor(() => expect(screen.getByRole("option", { name: "Kiwi" })).toHaveAttribute("data-selected"));
    await expect(screen.queryByRole("option", { name: /Create/ })).not.toBeInTheDocument();
  },
};

export const CreatableKeyboard: Story = {
  args: { onCreate: fn() },
  render: args => <CreatableFruits {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole("combobox", { name: "Fruit" }), "Lime");
    await screen.findByRole("option", { name: "Create \"Lime\"" });
    await userEvent.keyboard("{ArrowDown}{Enter}");
    await expect(args.onCreate).toHaveBeenCalledWith("Lime");
  },
};

// With grouped items, the "create" option comes in a group of its own, after the others
export const CreatableGroups: StoryObj<typeof BaseCombobox.Root<Food>> = {
  args: { onCreate: fn() },
  render: args => (
    <div className="w-64">
      <BaseCombobox.Root {...args} items={foodGroups}>
        {inputGroup("Food")}
        <BaseCombobox.Popup className={popupStyles} sideOffset={4} renderPositioner={positioner}>
          <BaseCombobox.List createItem={createItem}>{renderFoodGroup}</BaseCombobox.List>
        </BaseCombobox.Popup>
      </BaseCombobox.Root>
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole("combobox", { name: "Food" }), "Ca");
    await waitFor(() => expect(screen.getAllByRole("option").map(option => option.textContent))
      .toEqual(["Carrot", "+Create \"Ca\""]));
    await userEvent.click(screen.getByRole("option", { name: "Create \"Ca\"" }));
    await expect(args.onCreate).toHaveBeenCalledWith("Ca");
  },
};

const chipStyles = "gap-1 rounded bg-neutral-100 py-0.5 pr-0.5 pl-2 text-sm text-neutral-900 data-highlighted:bg-blue-100";

const chipsInput = (label: string) => (
  <BaseCombobox.Chips className="min-h-9 w-full gap-1 rounded-md border border-neutral-300 bg-white p-1 focus-within:border-blue-400">
    <BaseCombobox.Value>
      {(selected: Fruit[]) => selected.map(fruit => (
        <BaseCombobox.Chip key={fruit.id} className={chipStyles}>
          {fruit.name}
          <BaseCombobox.ChipRemove aria-label={`Remove ${fruit.name}`} className={iconButtonStyles}>×</BaseCombobox.ChipRemove>
        </BaseCombobox.Chip>
      ))}
    </BaseCombobox.Value>
    <BaseCombobox.Input aria-label={label} size="xs" className="min-w-12 flex-1 outline-none" />
  </BaseCombobox.Chips>
);

// `multiple` selects several items. `Value` renders them as chips inside `Chips`.
export const Multiple: StoryObj<typeof BaseCombobox.Root<Fruit, true>> = {
  args: { multiple: true, onValueChange: fn() },
  render: args => (
    <div className="w-72">
      <BaseCombobox.Root {...args} {...fruitProps} items={fruits}>
        {chipsInput("Fruits")}
        <BaseCombobox.Popup className={popupStyles} sideOffset={4} renderPositioner={positioner}>
          <BaseCombobox.List>{renderFruit}</BaseCombobox.List>
        </BaseCombobox.Popup>
      </BaseCombobox.Root>
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("combobox", { name: "Fruits" });
    await userEvent.type(input, "ap");
    await userEvent.click(await screen.findByRole("option", { name: "Apple" }));
    await userEvent.type(input, "ch");
    await userEvent.click(await screen.findByRole("option", { name: "Cherry" }));
    await expect(args.onValueChange).toHaveBeenLastCalledWith([fruits[0], fruits[2]], expect.any(Event));

    await userEvent.click(canvas.getByRole("button", { name: "Remove Apple" }));
    await expect(args.onValueChange).toHaveBeenLastCalledWith([fruits[2]], expect.any(Event));
    await expect(canvas.queryByRole("button", { name: "Remove Apple" })).not.toBeInTheDocument();
  },
};

export const MultipleCreatable: StoryObj<typeof BaseCombobox.Root<Fruit, true>> = {
  args: { multiple: true, onValueChange: fn(), onCreate: fn() },
  render: args => (
    <div className="w-72">
      <BaseCombobox.Root {...args} {...fruitProps} items={fruits} defaultValue={[fruits[0]]}>
        {chipsInput("Fruits")}
        <BaseCombobox.Popup className={popupStyles} sideOffset={4} renderPositioner={positioner}>
          <BaseCombobox.List createItem={createItem}>{renderFruit}</BaseCombobox.List>
        </BaseCombobox.Popup>
      </BaseCombobox.Root>
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole("combobox", { name: "Fruits" }), "Kiwi");
    await userEvent.click(await screen.findByRole("option", { name: "Create \"Kiwi\"" }));
    await expect(args.onCreate).toHaveBeenCalledWith("Kiwi");
    // The selection is unchanged: no "create" chip
    await expect(args.onValueChange).not.toHaveBeenCalled();
    await expect(canvas.getAllByRole("button", { name: /^Remove/ })).toHaveLength(1);
  },
};

const sizes = ["lg", "md", "sm", "xs"] as const;

// The input shares `BaseInput`'s sizes, so both line up in a form
export const Sizes: Story = {
  render: args => (
    <div className="flex w-72 flex-col gap-2">
      {sizes.map(size => (
        <div key={size} className="flex gap-2">
          <BaseInput size={size} aria-label={`Input ${size}`} placeholder={size} className={inputStyles} />
          <BaseCombobox.Root {...args} {...fruitProps} items={fruits}>
            <BaseCombobox.Input size={size} aria-label={`Combobox ${size}`} placeholder={size} className={inputStyles} />
          </BaseCombobox.Root>
        </div>
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    for (const size of sizes) {
      const input = canvas.getByRole("textbox", { name: `Input ${size}` });
      const combobox = canvas.getByRole("combobox", { name: `Combobox ${size}` });
      await expect(combobox.offsetHeight).toBe(input.offsetHeight);
    }
  },
};

const wait = (ms: number) => new Promise(resolve => {
  setTimeout(resolve, ms);
});

type Saved = { sent: string };

// Stands in for a server action. Grape (id 4) passes the browser and fails on the server.
const saveFruits: FormAction<Saved> = async (_state, formData): Promise<FormActionState<Saved>> => {
  await wait(100);
  if (formData.get("favorite") === "4") {
    return { status: "failure", fieldErrors: { favorite: [{ code: "Grapes are out of season" }] } };
  }
  const sent = [...formData.entries()].map(([key, value]) => `${key}=${String(value)}`).join(",");
  return { status: "success", data: { sent } };
};

const FruitForm = () => {
  const [log, setLog] = useState<string[]>([]);
  return (
    <div className="flex w-72 flex-col gap-3">
      <BaseForm
        action={saveFruits}
        formatMessage={code => (code === "valueMissing" ? "Pick a fruit" : code)}
        onResult={result => {
          setLog(entries => [...entries, result.status === "success" ? `sent: ${result.data.sent}` : result.status]);
        }}
        className="flex flex-col gap-3"
      >
        <BaseFormField
          name="favorite"
          label="Favorite"
          schema={z.string().min(1)}
          renderErrors={<p className="text-sm text-red-600" />}
        >
          {constraints => (
            <BaseCombobox.Root {...fruitProps} items={fruits} required={constraints.required}>
              <BaseCombobox.Input className={inputStyles} />
              <BaseCombobox.Popup className={popupStyles} sideOffset={4} renderPositioner={positioner}>
                <BaseCombobox.List>{renderFruit}</BaseCombobox.List>
              </BaseCombobox.Popup>
            </BaseCombobox.Root>
          )}
        </BaseFormField>
        <BaseFormField name="others" label="Others" schema={z.array(z.string()).optional()}>
          {() => (
            <BaseCombobox.Root {...fruitProps} items={fruits} multiple defaultValue={[fruits[0], fruits[1]]}>
              <BaseCombobox.Input className={inputStyles} />
              <BaseCombobox.Popup className={popupStyles} sideOffset={4} renderPositioner={positioner}>
                <BaseCombobox.List>{renderFruit}</BaseCombobox.List>
              </BaseCombobox.Popup>
            </BaseCombobox.Root>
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

// Inside `BaseFormField` (through its `children`): the field's name, label, validation and server errors apply.
// `itemToStringValue` decides what's submitted, and a `multiple` combobox submits one value per item.
export const InForm: Story = {
  render: () => <FruitForm />,
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole("combobox", { name: "Favorite" });
    const save = canvas.getByRole("button", { name: "Save" });
    const log = canvas.getByRole("list", { name: "onResult calls" });

    // `required` from the schema blocks an empty submit in the browser
    await userEvent.click(save);
    await expect(await canvas.findByText("Pick a fruit")).toBeVisible();
    await expect(log.children).toHaveLength(0);

    // Server errors show under the field
    await userEvent.type(input, "Grape");
    await userEvent.click(await screen.findByRole("option", { name: "Grape" }));
    await userEvent.click(save);
    await expect(await canvas.findByText("Grapes are out of season")).toBeVisible();
    await expect(input).toHaveAttribute("data-invalid");

    await userEvent.clear(input);
    await userEvent.type(input, "Mango");
    await userEvent.click(await screen.findByRole("option", { name: "Mango" }));
    await userEvent.click(save);
    await waitFor(() => expect(log.lastElementChild).toHaveTextContent("sent: favorite=5,others=1,others=2"));
  },
};
