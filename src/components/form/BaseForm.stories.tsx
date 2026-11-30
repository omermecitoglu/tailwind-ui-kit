import { useState } from "react";
import { z } from "zod";
import PulseButton from "../button/PulseButton";
import BaseForm from "./BaseForm";
import BaseFormField from "./BaseFormField";
import useFormMessages from "./useFormMessages";
import type { MessageFormatter } from "./FormContext";
import type { FormAction, FormActionState } from "@omer-x/next-form-actions";
import type { Meta, StoryObj } from "@storybook/react-vite";

const texts: Record<string, string> = {
  required: "This field is required",
  valueMissing: "This field is required",
  too_small: "At least {minimum} characters",
  tooShort: "At least {minimum} characters",
  taken: "This name is taken",
  passwords_mismatch: "Passwords don't match",
  SERVER_DOWN: "The server is down, try again later",
};

// Apps would call their i18n library here, e.g. next-intl's `t(code, params)`
const formatMessage: MessageFormatter = (code, params = {}) => (texts[code] ?? code)
  .replace(/\{(\w+)\}/g, (match, name: string) => (name in params ? String(params[name]) : match));

const wait = (ms: number) => new Promise(resolve => {
  setTimeout(resolve, ms);
});

// Stands in for a server action made with `defineFormAction`
type Profile = { id: number };

const saveProfile: FormAction<Profile> = async (_state, formData): Promise<FormActionState<Profile>> => {
  await wait(600);
  const name = String(formData.get("name") ?? "");
  if (!name) return { status: "failure", fieldErrors: { name: [{ code: "required" }] } };
  if (name.length < 3) {
    return { status: "failure", fieldErrors: { name: [{ code: "too_small", params: { minimum: 3, origin: "string" } }] } };
  }
  if (name === "taken") return { status: "failure", fieldErrors: { name: [{ code: "taken" }] } };
  if (name === "down") return { status: "failure", fieldErrors: {}, message: { type: "error", text: "SERVER_DOWN" } };
  if (name === "orphan") return { status: "failure", fieldErrors: { "": [{ code: "passwords_mismatch" }] } };
  return { status: "success", data: { id: Math.floor(Math.random() * 1000) } };
};

const inputStyles = "w-full rounded border border-neutral-300 px-2 py-1 data-invalid:border-red-500";
const errorStyles = <p className="text-sm text-red-600" />;

const FormAlerts = () => {
  const { messages } = useFormMessages();
  return messages.map(message => (
    <div
      key={message.key}
      data-type={message.type}
      className="rounded p-2 text-sm data-[type=error]:bg-red-100 data-[type=warning]:bg-amber-100"
    >
      {message.text}
    </div>
  ));
};

type ProfileFormProps = {
  resetOnSuccess: boolean,
};

const ProfileForm = ({ resetOnSuccess }: ProfileFormProps) => {
  const [log, setLog] = useState<string[]>([]);
  const [role, setRole] = useState("viewer");
  return (
    <div className="flex w-80 flex-col gap-4">
      <BaseForm
        action={saveProfile}
        formatMessage={formatMessage}
        resetOnSuccess={resetOnSuccess}
        onResult={result => {
          setLog(entries => [...entries, result.status === "success" ? `success #${result.data.id}` : result.status]);
        }}
        className="flex flex-col gap-3"
      >
        <FormAlerts />
        <BaseFormField
          name="name"
          label="Name (try: taken, down, orphan)"
          schema={z.string().min(2)}
          control={<input className={inputStyles} />}
          renderErrors={errorStyles}
        />
        <label className="flex flex-col gap-1">
          <span>Role (controlled)</span>
          <select name="role" value={role} onChange={e => setRole(e.target.value)} className={inputStyles}>
            <option value="viewer">Viewer</option>
            <option value="editor">Editor</option>
          </select>
        </label>
        <PulseButton type="submit" className="rounded bg-neutral-200 px-3 py-1 data-submitting:opacity-50">
          Save
        </PulseButton>
      </BaseForm>
      <ol className="text-sm text-neutral-500" aria-label="onResult calls">
        {log.map((entry, index) => <li key={index}>{entry}</li>)}
      </ol>
    </div>
  );
};

const meta = {
  title: "Form/BaseForm",
  component: ProfileForm,
  args: {
    resetOnSuccess: false,
  },
} satisfies Meta<typeof ProfileForm>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const ResetOnSuccess: Story = {
  args: { resetOnSuccess: true },
};
