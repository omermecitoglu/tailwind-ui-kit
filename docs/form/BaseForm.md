# `BaseForm`

Import from `@omer-x/tailwind-ui-kit/form`. See the [README](../../README.md) for setup, theming and the other components.

A Base UI [`Form`](https://base-ui.com/react/components/form) connected to an action through React's `useActionState`. Actions are made with [`@omer-x/next-form-actions`](https://github.com/omermecitoglu/next-form-actions) (v2), which defines the result shape. Install it next to the kit:

```sh
npm install @omer-x/next-form-actions@^2.0.0-alpha.2
```

| Prop | Type | Description |
|------|------|-------------|
| `action` | `FormAction<Data>` | The action, e.g. `saveProduct` or `completeSale.bind(null, saleId)`. `Data` is what it returns on success |
| `formatMessage` | `(code: string, params?: Record<string, unknown>, context?: { field?: string }) => string` | Turns error codes and message texts into display text (see below). Without it, codes are shown as they are, prefixed with the field name for errors of fields the form doesn't render (`kind: invalid_value`) |
| `onResult` | `(result: FormActionState<Data>) => void` | Called once per completed submission, when the action returns. Never on mount |
| `resetOnSuccess` | `boolean` | After a successful result, reset every field inside the form to its default (see below) |
| `defaultValues` | `Record<string, unknown>` | The values the fields start with. Used by `onlyDirty`, and to refresh the fields when they change (see below). Give each field its own `defaultValue` too |
| `onlyDirty` | `boolean` | Submit only the fields whose value differs from the `defaultValues` it was rendered with. Fields are compared by name, so multi-selects and checkbox groups take an array default. A changed field with no value (an unchecked checkbox, a cleared multi-select) is sent as an empty value |
| …rest | `<form>` props | Except `action` |

**How the result is used.** The action resolves to `{ status: "idle" }`, `{ status: "success", data }` or `{ status: "failure", fieldErrors, message? }`:

- `fieldErrors[name]` are shown under the `BaseFormField` with that `name`. A field can have several errors.
- `message` (`{ type: "error" | "warning", text }`) is a **form-level message**.
- Field errors with no matching field in the form (a schema field you didn't render, or an object-level refine without a `path`, under the `""` key) also become form-level messages, so they are never silently lost.
- `BaseForm` renders no form-level messages itself. Show them wherever you like with `useFormMessages()`.
- Read the pending state and the latest result (e.g. for a "Saving…" label or a success message) with [`useFormSubmission()`](useFormSubmission.md).

The form never resets after a submission, so after a failure the user keeps what they typed. That includes controlled checkboxes and selects.

**New `defaultValues`.** When their content changes, the form remounts its children so the fields show the new values. This happens when Next.js shows a visited page again from `<Activity>` after a save. A new object with the same content changes nothing.

- **Unsaved edits are never lost.** While the user has some, the whole form stays as it is. With `onlyDirty`, the fields they didn't touch aren't sent, so an old value on screen can't undo a newer save. Without `onlyDirty`, every field is sent as shown.
- **Saved in place:** fields that already show the new values are not remounted, so the focus stays where it is.
- Components inside the form lose their state when it remounts, like with `resetOnSuccess`.
- This needs `defaultValues` on the form. If only the fields have defaults, give the form a `key` that changes with the data (e.g. `updatedAt`).

**`formatMessage`** receives every text the form shows:

| What | `code` | `params` |
|------|--------|----------|
| Server field error | Zod issue code or your custom code: `required`, `too_small`, `invalid_email`, `taken`, … | From the error, e.g. `{ minimum: 3, origin: "string" }` |
| Browser validity state | `valueMissing`, `typeMismatch`, `patternMismatch`, `tooShort`, `tooLong`, `rangeUnderflow`, `rangeOverflow`, `stepMismatch`, `badInput` | `{ minimum }` for `tooShort` / `rangeUnderflow`, `{ maximum }` for `tooLong` / `rangeOverflow` (taken from the field's schema) |
| Form message | The message's `text`, e.g. `SALE_ALREADY_COMPLETED` | none |

The third argument, `context`, is `{ field }` only for a server field error whose field the form doesn't render, so the error is shown as a form-level message. Use it to say which field failed. It is left out for errors under the `""` key, which belong to no field:

```tsx
formatMessage={(code, params, context) => {
  const text = t(code as Parameters<typeof t>[0], params as Record<string, string>);
  return context?.field ? `${t(`fields.${context.field}` as Parameters<typeof t>[0])}: ${text}` : text;
}}
```

It is a function, so it can't be passed from a server component. Set it once in your themed form wrapper, and every form in the app gets translated messages:

```tsx
// src/components/Form.tsx
"use client";
import { BaseForm, type BaseFormProps } from "@omer-x/tailwind-ui-kit/form";
import { useTranslations } from "next-intl";

const Form = <Data,>(props: BaseFormProps<Data>) => {
  const t = useTranslations("Form");
  return (
    <BaseForm
      {...props}
      formatMessage={(code, params) => {
        // Codes come from the server at runtime, so they are plain strings
        const key = code as Parameters<typeof t>[0];
        return t.has(key) ? t(key, params as Record<string, string>) : code;
      }}
    />
  );
};

export default Form;
```

The cast is needed when your app types its messages (next-intl's `AppConfig`): `t` and `t.has` then accept only known keys, and a `string` code fails with TS2345. `t.has` shows the code itself when no message exists, instead of letting next-intl log an error for a code you haven't translated yet.

```json
{
  "Form": {
    "required": "This field is required",
    "valueMissing": "This field is required",
    "too_small": "{origin, select, string {At least {minimum, plural, one {# character} other {# characters}}} other {At least {minimum}}}",
    "tooShort": "At least {minimum, plural, one {# character} other {# characters}}",
    "SALE_ALREADY_COMPLETED": "This sale is already completed"
  }
}
```

**Typing a wrapper.** Use `BaseFormProps<Data>`, not `ComponentProps<typeof BaseForm<Data>>`: TypeScript can't infer `Data` from `action` through `ComponentProps`, so `onResult`'s `result.data` would be `unknown`. A bound action has the same problem when it's written inline: `action={createProduct.bind(null, locale)}` on a generic wrapper infers `Data = unknown`, because `bind` is a generic call itself. Assign it to a `const` first:

```tsx
const createProductInLocale = createProduct.bind(null, locale);

<Form action={createProductInLocale} onResult={result => result.status === "success" && router.push(`/products/${result.data.id}`)}>
```

**Per-form texts.** When the same code needs a different text in each form (`update_failed` on the profile form vs. the billing form), have your wrapper take a `messages` map instead, optionally falling back to the global namespace. A plain object, unlike `formatMessage`, can be passed from a server component, so each page can load its own texts:

```tsx
// src/components/Form.tsx
"use client";
import { BaseForm, type BaseFormProps } from "@omer-x/tailwind-ui-kit/form";
import { useTranslations } from "next-intl";

type FormProps<Data> = Omit<BaseFormProps<Data>, "formatMessage"> & {
  /** Texts for this form only, by code. Codes it doesn't list fall back to the "Form" namespace. */
  messages?: Record<string, string>,
};

const Form = <Data,>({ messages, ...props }: FormProps<Data>) => {
  const t = useTranslations("Form");
  return (
    <BaseForm
      {...props}
      formatMessage={(code, params) => {
        if (messages?.[code]) return messages[code];
        const key = code as Parameters<typeof t>[0];
        return t.has(key) ? t(key, params as Record<string, string>) : code;
      }}
    />
  );
};

export default Form;
```

```tsx
// src/app/settings/page.tsx (a server component)
const t = await getTranslations("ProfilePage");

<Form action={updateProfile} messages={{ update_failed: t("update_failed"), hostname_taken: t("hostname_taken") }}>
```

- **Global namespace only:** your codes mean the same in every form. The simplest setup.
- **Per-form map:** the same code needs different texts, or the texts belong with the page. Map texts are plain strings, so format any params (`{ minimum }`) before passing them, or leave those codes to the global namespace.

**`resetOnSuccess`** remounts the form's children after a successful result. Uncontrolled inputs go back to their `defaultValue`, and components inside the form lose their state, including controlled ones. State kept *outside* the form (e.g. in the page that renders it) is not reset.

```tsx
// actions.ts
"use server";
export const saveProfile = defineFormAction({
  schema: z.object({ name: z.string().min(3) }),
  action: input => async () => {
    if (await isDown()) displayMessage("error", "SERVER_DOWN");
    return await save(input);                       // becomes state.data
  },
});
```

```tsx
<Form action={saveProfile} onResult={result => result.status === "success" && dialog.close()} className="flex flex-col gap-4">
  <FormAlerts />
  <FormField name="name" label="Name" schema={z.string().min(3)} />
  <Button type="submit">Save</Button>
</Form>
```

Forms can be nested. A submit inside an inner form does not submit the outer one.
