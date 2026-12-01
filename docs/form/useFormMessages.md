# `useFormMessages`

Import from `@omer-x/tailwind-ui-kit/form`. See the [README](../../README.md) for setup, theming and the other components.

Returns the form-level messages of the latest result of the surrounding `BaseForm`, already passed through `formatMessage`. Call it anywhere inside the form.

```ts
const { messages, submissionId } = useFormMessages();
// messages: { key: string, type: "error" | "warning", text: string }[]
// submissionId: changes once per completed submission
```

```tsx
// Inline alerts, placed anywhere in the form
const FormAlerts = () => {
  const { messages } = useFormMessages();
  return messages.map(m => <Alert key={m.key} type={m.type}>{m.text}</Alert>);
};

// Toasts: fire once per submission, not on every re-render
const FormToasts = () => {
  const { messages, submissionId } = useFormMessages();
  const { add } = useToast();
  useEffect(() => {
    messages.forEach(m => add({ type: m.type, description: m.text }));
  }, [submissionId]);
  return null;
};
```
