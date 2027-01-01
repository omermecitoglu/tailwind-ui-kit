import { Activity, type ComponentProps, type ReactNode, useState } from "react";
import { createPortal } from "react-dom";
import { expect, screen, waitFor } from "storybook/test";
import { type ZodType, z } from "zod";
import BaseButton from "../button/BaseButton";
import BaseForm, { type BaseFormProps } from "./BaseForm";
import BaseFormField from "./BaseFormField";
import BaseInput from "./BaseInput";
import getFieldConstraints from "./getFieldConstraints";
import useFormMessages from "./useFormMessages";
import useFormSubmission from "./useFormSubmission";
import type { MessageFormatter } from "./FormContext";
import type { FieldConstraints } from "./fieldTypes";
import type { FormAction, FormActionState } from "@omer-x/next-form-actions";
import type { Meta, StoryObj } from "@storybook/react-vite";

const texts: Record<string, string> = {
  required: "This field is required",
  valueMissing: "This field is required",
  too_small: "At least {minimum} characters",
  tooShort: "At least {minimum} characters",
  taken: "This name is taken",
  passwords_mismatch: "Passwords don't match",
  invalid_value: "Invalid value",
  SERVER_DOWN: "The server is down, try again later",
};

const fieldLabels: Record<string, string> = {
  kind: "Type",
};

// Apps would call their i18n library here, e.g. next-intl's `t(code, params)`
const formatMessage: MessageFormatter = (code, params = {}, context = {}) => {
  const text = (texts[code] ?? code)
    .replace(/\{(\w+)\}/g, (match, name: string) => (name in params ? String(params[name]) : match));
  // An error of a field the form doesn't render: say which field it is
  return context.field ? `${fieldLabels[context.field] ?? context.field}: ${text}` : text;
};

const wait = (ms: number) => new Promise(resolve => {
  setTimeout(resolve, ms);
});

type Saved = { sent: string };

// Stands in for a server action made with `defineFormAction`. The schema on the "server" is stricter
// (min 3) than the field's schema (min 2), so "ab" passes the browser and fails on the server.
const saveProfile: FormAction<Saved> = async (_state, formData): Promise<FormActionState<Saved>> => {
  await wait(300);
  const name = formData.get("name");
  if (typeof name === "string" && name.length < 3) {
    return { status: "failure", fieldErrors: { name: [{ code: "too_small", params: { minimum: 3, origin: "string" } }] } };
  }
  if (name === "taken") return { status: "failure", fieldErrors: { name: [{ code: "taken" }] } };
  if (name === "down") return { status: "failure", fieldErrors: {}, message: { type: "error", text: "SERVER_DOWN" } };
  if (name === "orphan") return { status: "failure", fieldErrors: { "": [{ code: "passwords_mismatch" }] } };
  if (name === "no kind") return { status: "failure", fieldErrors: { kind: [{ code: "invalid_value" }] } };
  return { status: "success", data: { sent: [...formData.keys()].join(",") } };
};

const inputStyles = "w-full rounded border border-neutral-300 px-2 py-1 data-invalid:border-red-500";
const errorStyles = <p className="text-sm text-red-600" />;

const FormAlerts = () => {
  const { messages } = useFormMessages();
  return messages.map(message => (
    <div
      key={message.key}
      role="alert"
      data-type={message.type}
      className="rounded p-2 text-sm data-[type=error]:bg-red-100 data-[type=warning]:bg-amber-100"
    >
      {message.text}
    </div>
  ));
};

// Reads the pending state and the latest result without wrapping the action
const SubmissionStatus = () => {
  const { pending, result } = useFormSubmission<Saved>();
  return (
    <p role="status" className="text-sm text-neutral-500">
      {pending ? "Saving…" : result.status === "success" && `Saved: ${result.data.sent}`}
    </p>
  );
};

type ProfileFormProps = {
  /**
   * Pass the story's `formatMessage`. Turn it off to see BaseForm's default formatter.
   */
  translated?: boolean,
  resetOnSuccess?: boolean,
  onlyDirty?: boolean,
};

const defaultValues = { name: "alice", role: "viewer" };

const ProfileForm = ({ translated = true, resetOnSuccess = false, onlyDirty = false }: ProfileFormProps) => {
  const [log, setLog] = useState<string[]>([]);
  return (
    <div className="flex w-80 flex-col gap-4">
      <BaseForm
        action={saveProfile}
        formatMessage={translated ? formatMessage : undefined}
        resetOnSuccess={resetOnSuccess}
        onlyDirty={onlyDirty}
        defaultValues={onlyDirty ? defaultValues : undefined}
        onResult={result => {
          setLog(entries => [...entries, result.status === "success" ? `success: ${result.data.sent}` : result.status]);
        }}
        className="flex flex-col gap-3"
      >
        <FormAlerts />
        <BaseFormField
          name="name"
          label="Name (try: taken, down, orphan, no kind)"
          schema={z.string().min(2)}
          control={<input className={inputStyles} defaultValue={onlyDirty ? defaultValues.name : undefined} />}
          renderErrors={errorStyles}
        />
        <RoleSelect />
        <BaseButton type="submit" className="bg-neutral-200 data-pending:opacity-50">
          Save
        </BaseButton>
        <SubmissionStatus />
      </BaseForm>
      <ol className="text-sm text-neutral-500" aria-label="onResult calls">
        {log.map((entry, index) => <li key={index}>{entry}</li>)}
      </ol>
    </div>
  );
};

// A controlled select inside the form: its state lives in the form, so `resetOnSuccess` resets it
const RoleSelect = () => {
  const [role, setRole] = useState(defaultValues.role);
  return (
    <label className="flex flex-col gap-1">
      <span>Role</span>
      <select name="role" value={role} onChange={e => setRole(e.target.value)} className={inputStyles}>
        <option value="viewer">Viewer</option>
        <option value="editor">Editor</option>
      </select>
    </label>
  );
};

const meta = {
  title: "Form/BaseForm",
  component: ProfileForm,
} satisfies Meta<typeof ProfileForm>;

export default meta;

type Story = StoryObj<typeof meta>;

const getParts = (canvas: Parameters<NonNullable<Story["play"]>>[0]["canvas"]) => ({
  name: canvas.getByRole("textbox"),
  role: canvas.getByRole("combobox", { name: "Role" }),
  save: canvas.getByRole("button", { name: "Save" }),
  log: canvas.getByRole("list", { name: "onResult calls" }),
});

export const Default: Story = {};

export const BrowserValidation: Story = {
  play: async ({ canvas, userEvent }) => {
    const { name, save, log } = getParts(canvas);
    await userEvent.click(save);
    await expect(await canvas.findByText("This field is required")).toBeVisible();
    await expect(name).toHaveAttribute("aria-invalid", "true");
    // Blocked in the browser: the action never ran
    await wait(400);
    await expect(log).toBeEmptyDOMElement();
    // `tooShort` can't be tested here: browsers only flag it after a real user edit, and userEvent
    // sets the value from script. Typing "a" for real shows "At least 2 characters".
    await expect(name).toHaveAttribute("minlength", "2");
  },
};

export const ServerErrors: Story = {
  play: async ({ canvas, userEvent }) => {
    const { name, save, log } = getParts(canvas);
    await expect(log).toBeEmptyDOMElement(); // onResult is not called on mount
    await userEvent.type(name, "ab");
    await userEvent.click(save);
    await expect(await canvas.findByText("At least 3 characters")).toBeVisible();
    await expect(name).toHaveAttribute("aria-invalid", "true");
    await userEvent.clear(name);
    await userEvent.type(name, "taken");
    await userEvent.click(save);
    await expect(await canvas.findByText("This name is taken")).toBeVisible();
    await expect(canvas.queryByText("At least 3 characters")).not.toBeInTheDocument();
    await expect(log.children).toHaveLength(2);
  },
};

export const FormMessages: Story = {
  play: async ({ canvas, userEvent }) => {
    const { name, save } = getParts(canvas);
    await userEvent.type(name, "down");
    await userEvent.click(save);
    await expect(await canvas.findByRole("alert")).toHaveTextContent("The server is down, try again later");
    // A field error with no field in the form becomes a form-level message
    await userEvent.clear(name);
    await userEvent.type(name, "orphan");
    await userEvent.click(save);
    await waitFor(() => expect(canvas.getByRole("alert")).toHaveTextContent("Passwords don't match"));
    // formatMessage gets the name of a field the form doesn't render
    await userEvent.clear(name);
    await userEvent.type(name, "no kind");
    await userEvent.click(save);
    await waitFor(() => expect(canvas.getByRole("alert")).toHaveTextContent("Type: Invalid value"));
  },
};

// Without `formatMessage`, codes are shown as they are. An error of a field the form doesn't
// render is prefixed with the field's name.
export const DefaultFormatter: Story = {
  args: { translated: false },
  play: async ({ canvas, userEvent }) => {
    const { name, save } = getParts(canvas);
    await userEvent.type(name, "ab");
    await userEvent.click(save);
    await expect(await canvas.findByText("too_small")).toBeVisible();
    await userEvent.clear(name);
    await userEvent.type(name, "no kind");
    await userEvent.click(save);
    await waitFor(() => expect(canvas.getByRole("alert")).toHaveTextContent("kind: invalid_value"));
    // The "" key belongs to no field, so there is no name to add
    await userEvent.clear(name);
    await userEvent.type(name, "orphan");
    await userEvent.click(save);
    await waitFor(() => expect(canvas.getByRole("alert")).toHaveTextContent(/^passwords_mismatch$/));
  },
};

export const KeepsValuesAfterFailure: Story = {
  play: async ({ canvas, userEvent }) => {
    const { name, role, save } = getParts(canvas);
    await userEvent.selectOptions(role, "editor");
    await userEvent.type(name, "ab");
    await userEvent.click(save);
    await canvas.findByText("At least 3 characters");
    await expect(name).toHaveValue("ab");
    await expect(role).toHaveValue("editor");
  },
};

export const OnResult: Story = {
  play: async ({ canvas, userEvent }) => {
    const { name, save, log } = getParts(canvas);
    await userEvent.type(name, "alice");
    await userEvent.click(save);
    await waitFor(() => expect(log.children).toHaveLength(1));
    // Identical results still call onResult again
    await userEvent.click(save);
    await waitFor(() => expect(log.children).toHaveLength(2));
    await expect(log).toHaveTextContent("success: name,role".repeat(2));
  },
};

export const Submission: Story = {
  play: async ({ canvas, userEvent }) => {
    const { name, save } = getParts(canvas);
    const status = canvas.getByRole("status");
    await expect(status).toBeEmptyDOMElement(); // idle before the first submission
    await userEvent.type(name, "ab");
    await userEvent.click(save);
    await waitFor(() => expect(status).toHaveTextContent("Saving…"));
    await canvas.findByText("At least 3 characters");
    await expect(status).toBeEmptyDOMElement(); // a failure is not a success
    await userEvent.type(name, "c");
    await userEvent.click(save);
    await waitFor(() => expect(status).toHaveTextContent("Saving…"));
    await waitFor(() => expect(status).toHaveTextContent("Saved: name,role"));
  },
};

export const ResetOnSuccess: Story = {
  args: { resetOnSuccess: true },
  play: async ({ canvas, userEvent }) => {
    const { name, role, save, log } = getParts(canvas);
    await userEvent.selectOptions(role, "editor");
    await userEvent.type(name, "ab");
    await userEvent.click(save);
    await canvas.findByText("At least 3 characters");
    await expect(name).toHaveValue("ab"); // no reset after a failure
    await userEvent.type(name, "c");
    await userEvent.click(save);
    await waitFor(() => expect(log).toHaveTextContent("success"));
    // onResult runs before the result is committed, so the reset shows up a moment later
    await waitFor(() => expect(canvas.getByRole("textbox")).toHaveValue(""));
    await expect(canvas.getByRole("combobox", { name: "Role" })).toHaveValue("viewer");
  },
};

export const OnlyDirty: Story = {
  args: { onlyDirty: true },
  play: async ({ canvas, userEvent }) => {
    const { role, save, log } = getParts(canvas);
    await userEvent.selectOptions(role, "editor");
    await userEvent.click(save);
    await waitFor(() => expect(log).toHaveTextContent("success: role"));
  },
};

// An edit page that Next.js keeps mounted in <Activity>, with a picker that holds its own state (#186)
const Picker = ({ defaultValue }: { defaultValue: string }) => {
  const [value, setValue] = useState(defaultValue);
  return (
    <button type="button" onClick={() => setValue("large")} className="border px-2 py-1">
      {`Size: ${value}`}
      <input type="hidden" name="size" value={value} />
    </button>
  );
};

const EditPage = ({ startHidden = false }: { startHidden?: boolean }) => {
  const [product, setProduct] = useState({ price: 5100, size: "small", note: "" });
  const [visible, setVisible] = useState(!startHidden);
  const [sent, setSent] = useState("nothing yet");
  const save: FormAction = (_state, formData) => {
    const changes = Object.fromEntries(formData);
    setSent(JSON.stringify(changes));
    setProduct(old => ({ ...old, ...changes }));
    return Promise.resolve({ status: "success", data: undefined });
  };
  return (
    <div className="flex w-80 flex-col gap-3">
      <button type="button" onClick={() => setVisible(shown => !shown)}>Toggle page</button>
      <button type="button" onClick={() => setProduct(old => ({ ...old, price: 200, size: "medium" }))}>Change product</button>
      <button type="button" onClick={() => setProduct(old => ({ ...old }))}>Same product</button>
      <Activity mode={visible ? "visible" : "hidden"}>
        <BaseForm action={save} defaultValues={product} onlyDirty className="flex flex-col gap-3">
          <BaseInput name="price" aria-label="Price" defaultValue={product.price} className="border" />
          <BaseInput name="note" aria-label="Note" defaultValue={product.note} className="border" />
          <Picker defaultValue={product.size} />
          <BaseButton type="submit">Save</BaseButton>
        </BaseForm>
      </Activity>
      <output aria-label="sent">{sent}</output>
    </div>
  );
};

export const NewDefaultValuesInActivity: Story = {
  render: () => <EditPage />,
  play: async ({ canvas, userEvent }) => {
    const click = (name: string | RegExp) => userEvent.click(canvas.getByRole("button", { name }));
    await click("Toggle page");
    await waitFor(() => expect(canvas.getByLabelText("Price")).not.toBeVisible());
    await click("Change product");
    await click("Toggle page");
    await waitFor(() => expect(canvas.getByLabelText("Price")).toHaveValue("200"));
    await expect(canvas.getByRole("button", { name: "Size: medium" })).toBeVisible();
    // Nothing was edited, so nothing is sent
    await click("Save");
    await waitFor(() => expect(canvas.getByLabelText("sent")).toHaveTextContent("{}"));
  },
};

// After an action that redirects, Next.js mounts a new form while the page is hidden. React runs no effects there,
// so the form first hears about its old values and the new ones at the same time: when it's shown.
export const NewDefaultValuesBeforeFirstShown: Story = {
  render: () => <EditPage startHidden />,
  play: async ({ canvas, canvasElement, userEvent }) => {
    const click = (name: string | RegExp) => userEvent.click(canvas.getByRole("button", { name }));
    await waitFor(() => expect(canvasElement.querySelector("[name=price]")).toHaveValue("5100"));
    await click("Change product");
    await click("Toggle page");
    await waitFor(() => expect(canvas.getByLabelText("Price")).toBeVisible());
    await waitFor(() => expect(canvas.getByLabelText("Price")).toHaveValue("200"));
    await expect(canvas.getByRole("button", { name: "Size: medium" })).toBeVisible();
    // Nothing was edited, so the old values aren't sent
    await click("Save");
    await waitFor(() => expect(canvas.getByLabelText("sent")).toHaveTextContent("{}"));
  },
};

export const NewDefaultValuesKeepEdits: Story = {
  render: () => <EditPage />,
  play: async ({ canvas, userEvent }) => {
    const click = (name: string | RegExp) => userEvent.click(canvas.getByRole("button", { name }));
    const note = canvas.getByLabelText("Note");
    await userEvent.type(note, "fragile");
    await click("Toggle page");
    await click("Change product");
    await click("Toggle page");
    await waitFor(() => expect(note).toBeVisible());
    await expect(note).toHaveValue("fragile");
    // The price on screen is old, but the user didn't touch it, so it isn't sent
    await click("Save");
    await waitFor(() => expect(canvas.getByLabelText("sent")).toHaveTextContent("{\"note\":\"fragile\"}"));
    // The edits are saved now, so the fields take the new values
    await waitFor(() => expect(canvas.getByLabelText("Price")).toHaveValue("200"));
  },
};

// After a save without a redirect, the fields already show the new values: they stay, and so does the focus
export const SavedInPlace: Story = {
  render: () => <EditPage />,
  play: async ({ canvas, userEvent }) => {
    const save = canvas.getByRole("button", { name: "Save" });
    await userEvent.type(canvas.getByLabelText("Note"), "fragile");
    await userEvent.click(save);
    await waitFor(() => expect(canvas.getByLabelText("sent")).toHaveTextContent("{\"note\":\"fragile\"}"));
    await waitFor(() => expect(save).not.toHaveAttribute("data-pending"));
    await expect(save).toHaveFocus();
    // The next save compares with the new values
    await userEvent.click(save);
    await waitFor(() => expect(canvas.getByLabelText("sent")).toHaveTextContent("{}"));
  },
};

// Server components send a new object on every render. The same content changes nothing.
export const SameDefaultValues: Story = {
  render: () => <EditPage />,
  play: async ({ canvas, userEvent }) => {
    const price = canvas.getByLabelText("Price");
    await userEvent.click(canvas.getByRole("button", { name: "Same product" }));
    await expect(canvas.getByLabelText("Price")).toBe(price);
  },
};

const NestedForms = () => {
  const [log, setLog] = useState<string[]>([]);
  const record = (name: string): FormAction => () => {
    setLog(entries => [...entries, name]);
    return Promise.resolve({ status: "success", data: undefined });
  };
  return (
    <BaseForm
      action={record("outer")}
      onSubmit={() => setLog(entries => [...entries, "outer onSubmit"])}
      className="flex flex-col gap-3 border p-3"
    >
      {/* Like a form in a dialog: separate in the DOM, but nested in React's tree, so React's submit event bubbles */}
      {createPortal(
        <BaseForm action={record("inner")} className="border p-3">
          <BaseButton type="submit">Inner</BaseButton>
        </BaseForm>,
        document.body,
      )}
      <BaseButton type="submit">Outer</BaseButton>
      <output aria-label="submitted">{log.join(",")}</output>
    </BaseForm>
  );
};

export const Nested: Story = {
  render: () => <NestedForms />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(screen.getByRole("button", { name: "Inner" }));
    await waitFor(() => expect(canvas.getByLabelText("submitted")).toHaveTextContent("inner"));
    await userEvent.click(canvas.getByRole("button", { name: "Outer" }));
    await waitFor(() => expect(canvas.getByLabelText("submitted")).toHaveTextContent(/^inner,outer onSubmit,outer$/));
  },
};

// What a server component passes: plain constraints read from the schema there, since a Zod schema
// can't be serialized to a client component (#146)
const serverConstraints = getFieldConstraints(z.string().min(2));

export const PlainConstraints: Story = {
  render: () => (
    <BaseForm action={saveProfile} formatMessage={formatMessage} className="flex w-80 flex-col gap-3">
      <BaseFormField
        name="name"
        label="Name"
        constraints={serverConstraints}
        control={<input className={inputStyles} />}
        renderErrors={errorStyles}
      />
      <BaseButton type="submit">Save</BaseButton>
    </BaseForm>
  ),
  play: async ({ canvas, userEvent }) => {
    const name = canvas.getByRole("textbox");
    await expect(name).toHaveAttribute("minlength", "2");
    await expect(name).toBeRequired();
    await userEvent.click(canvas.getByRole("button", { name: "Save" }));
    await expect(await canvas.findByText("This field is required")).toBeVisible();
  },
};

// An app's themed wrapper. With `BaseFormProps<Data>`, `Data` is still inferred from `action`,
// so `onResult` gets a typed `result.data` (#142)
const ThemedForm = <Data,>(props: Omit<BaseFormProps<Data>, "formatMessage">) => (
  <BaseForm {...props} formatMessage={formatMessage} className="flex w-80 flex-col gap-3" />
);

const ThemedProfileForm = () => {
  const [sent, setSent] = useState<string>();
  return (
    <ThemedForm
      action={saveProfile}
      onResult={result => setSent(result.status === "success" ? result.data.sent : result.status)}
    >
      <BaseFormField name="name" label="Name" schema={z.string()} control={<input className={inputStyles} />} />
      <BaseButton type="submit">Save</BaseButton>
      <output aria-label="sent">{sent}</output>
    </ThemedForm>
  );
};

export const ThemedWrapper: Story = {
  render: () => <ThemedProfileForm />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole("textbox", { name: "Name" }), "alice");
    await userEvent.click(canvas.getByRole("button", { name: "Save" }));
    await waitFor(() => expect(canvas.getByRole("status", { name: "sent" })).toHaveTextContent("name"));
  },
};

// An app's themed field with no directive: it reads the constraints and calls a `children` function itself,
// so neither the schema nor the function crosses into a client component (#153)
type SchemaFieldProps = Omit<ComponentProps<typeof BaseFormField>, "schema" | "constraints" | "children"> & {
  schema: ZodType,
  children?: ReactNode | ((constraints: FieldConstraints) => ReactNode),
};

const SchemaField = ({ schema, children, ...props }: SchemaFieldProps) => {
  const constraints = getFieldConstraints(schema);
  return (
    <BaseFormField {...props} constraints={constraints} renderErrors={errorStyles}>
      {typeof children === "function" ? children(constraints) : children}
    </BaseFormField>
  );
};

export const SchemaWrapper: Story = {
  render: () => (
    <BaseForm action={saveProfile} formatMessage={formatMessage} className="flex w-80 flex-col gap-3">
      <SchemaField name="name" label="Name" schema={z.string().min(2)} control={<input className={inputStyles} />} />
      <SchemaField name="role" label="Role" schema={z.string().min(1)}>
        {constraints => (
          <select name="role" required={constraints.required} className={inputStyles}>
            <option value="">Pick one</option>
            <option value="viewer">Viewer</option>
          </select>
        )}
      </SchemaField>
      <BaseButton type="submit">Save</BaseButton>
    </BaseForm>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("textbox", { name: "Name" })).toHaveAttribute("minlength", "2");
    await expect(canvas.getByRole("combobox")).toBeRequired();
  },
};
