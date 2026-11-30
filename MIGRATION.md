# Migrating from 1.0.0-alpha.18 to 1.0.0-alpha.19+

Each breaking change has its own section with before / after code and the reason for it.

- **Mechanical:** a rename or a type change. The compiler points you to every place to fix.
- **Check manually:** behavior changed. Code still compiles, but may act differently.

## Form

### `BaseForm` takes a `@omer-x/next-form-actions` v2 action (mechanical, #10)

The action now returns the typed `FormActionState` of `@omer-x/next-form-actions` v2 instead of a flat `Record<string, string>`. Install it, and migrate your actions with [its own guide](https://github.com/omermecitoglu/next-form-actions/blob/main/MIGRATION.md).

```sh
npm install @omer-x/next-form-actions@^2.0.0-alpha.1
```

```diff
- export async function saveProfile(_state: unknown, formData: FormData) {
-   if (await isTaken(name)) return { name: "name_taken" };
-   return { "[success]": "saved" };
- }
+ export const saveProfile = defineFormAction({
+   schema: z.object({ name: z.string().refine(async name => !(await isTaken(name)), { params: { customErrorCode: "taken" } }) }),
+   action: input => async () => save(input),
+ });
```

**Why:** the flat record mixed field errors and form messages in one namespace, its rules were invisible in the types, it couldn't carry data, and success had to be guessed from a `[success]` key.

### `messages` and `clientSideErrors` are replaced by `formatMessage` (mechanical, #10)

`BaseForm`'s `messages`, and `BaseFormField`'s `messages` and `clientSideErrors`, are removed. One `formatMessage(code, params)` on `BaseForm` formats every text: server error codes, browser validity states and form message texts. Set it in your themed form wrapper:

```diff
  // src/components/Form.tsx
  "use client";
+ const t = useTranslations("Form");
- <BaseForm {...props} messages={messages} />
+ <BaseForm {...props} formatMessage={(code, params) => t(code, params)} />
```

```diff
  <BaseFormField
    name="username"
    schema={z.string().min(3)}
-   clientSideErrors={{ valueMissing: "Required", tooShort: min => `At least ${min} characters` }}
  />
```

```diff
  // en.json
  "Form": {
-   "REQUIRED": "This field is required",
+   "required": "This field is required",
+   "valueMissing": "This field is required",
+   "tooShort": "At least {minimum} characters",
+   "too_small": "At least {minimum} characters"
  }
```

Server codes are now lowercase Zod issue codes (`required`, `too_small`, …) with params like `{ minimum, origin }`. Browser validity states get `{ minimum }` (`tooShort`, `rangeUnderflow`) or `{ maximum }` (`tooLong`, `rangeOverflow`). See the README for the full list.

**Why:** server and browser errors were configured in two places, and plain lookup maps couldn't use error params ("at least 3 characters") or plurals.

### `BaseForm` renders no messages: use `useFormMessages()` (mechanical, #58)

`renderMessages` is removed, and `BaseForm` no longer renders form-level messages at the top of the form. Render them yourself, wherever you want:

```diff
- <Form action={save} renderMessages={<div className="rounded p-3 data-[message-type=default]:bg-red-100" />}>
+ <Form action={save}>
+   <FormAlerts />
    ...
  </Form>
```

```tsx
const FormAlerts = () => {
  const { messages } = useFormMessages();
  return messages.map(m => <Alert key={m.key} type={m.type}>{m.text}</Alert>);
};
```

`data-message-type` is gone. Each message has a `type` (`"error"` or `"warning"`) instead. For toasts, run your effect on `submissionId`, which changes once per submission.

**Why:** apps couldn't show messages as toasts, use their own alert boxes, or move them (next to the submit button, into a dialog footer, …).

### `onStateChange` is replaced by `onResult` (check manually, #62)

```diff
- <Form action={update} onStateChange={state => state["[success]"] && dialog.close()}>
+ <Form action={update} onResult={result => result.status === "success" && dialog.close()}>
```

`onResult` is called once per completed submission, right when the action returns. Unlike `onStateChange`, it is **not** called on mount, and two identical results in a row trigger two calls. Remove any guard you added against the initial call.

**Why:** `onStateChange` ran from an effect, so it fired on mount with the empty initial state, and success had to be guessed from the result's keys.

### Forms no longer reset after submit (check manually, #4)

`BaseForm` used to submit through `<form action>`, which made React reset the form after every submission. That also put controlled checkboxes and selects back to their first rendered values in the DOM. Now nothing is reset: after a failure the user keeps what they typed.

Remove the workarounds:

- hidden inputs that mirrored controlled checkbox or select values,
- a `key` on fields or on the form that changed after each submit.

If a form should be cleared after a **successful** submit (e.g. "add another"), use the new `resetOnSuccess` prop instead of changing its `key`:

```diff
- <Form key={formKey} action={create} onStateChange={() => setFormKey(k => k + 1)}>
+ <Form action={create} resetOnSuccess>
```
