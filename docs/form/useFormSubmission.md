# `useFormSubmission`

Import from `@omer-x/tailwind-ui-kit/form`. See the [README](../../README.md) for setup, theming and the other components.

Returns the submission state of the surrounding `BaseForm`. Call it anywhere inside the form.

```ts
const { pending, result, submissionId } = useFormSubmission<Data>();
// pending: true while the form submits (the same value submit buttons use)
// result: the latest FormActionState<Data>, { status: "idle" } before the first submission
// submissionId: changes once per completed submission
```

`Data` is what the form's action returns on success. The hook can't infer it from the form, so you pass it, like with `useActionState`. It defaults to `unknown`.

Not to be confused with react-dom's `useFormStatus`: `BaseForm` doesn't submit through `<form action>`, so `useFormStatus` never sees it pending.

```tsx
// A save label, without wrapping the action to track the pending state
const SaveButton = () => {
  const t = useTranslations("Form");
  const { pending } = useFormSubmission();
  return <Button type="submit">{pending ? t("saving") : t("save")}</Button>;
};

// Lock extra fields while submitting
const { pending } = useFormSubmission();
<fieldset disabled={pending}>…</fieldset>

// A success message inside the form (next-form-actions has no success message)
const SavedAlert = () => {
  const { result } = useFormSubmission<Profile>();
  return result.status === "success" && <Alert>Saved {result.data.name}</Alert>;
};
```

For error and warning messages, use [`useFormMessages`](useFormMessages.md): it already formats them through `formatMessage`.
