# `BaseDialog`

Import from `@omer-x/tailwind-ui-kit/dialog`. See the [README](../../README.md) for setup, theming and the other components.

A Base UI [`Dialog`](https://base-ui.com/react/components/dialog) made of a few parts. `Popup` brings its portal and backdrop, so a simple dialog needs no more than this:

```tsx
import { BaseDialog } from "@omer-x/tailwind-ui-kit/dialog";

<BaseDialog.Root>
  <BaseDialog.Trigger render={<Button />}>Delete</BaseDialog.Trigger>
  <BaseDialog.Popup className="rounded-lg bg-white p-6 shadow-lg">
    <BaseDialog.Title>Delete item?</BaseDialog.Title>
    <BaseDialog.Description>This can't be undone.</BaseDialog.Description>
    <BaseDialog.Close render={<Button />}>Cancel</BaseDialog.Close>
  </BaseDialog.Popup>
</BaseDialog.Root>
```

The parts are reached with dot notation (`BaseDialog.Popup`), which only works in client components. Build dialogs in a `"use client"` file, e.g. your app's themed wrapper.

| Part | Renders | Description |
|------|---------|-------------|
| `BaseDialog.Root` | nothing | Groups the parts and holds the open state |
| `BaseDialog.Trigger` | `<button>` | Opens the dialog. `data-popup-open` while its dialog is open |
| `BaseDialog.Popup` | `<div>` | The dialog's window, portaled with a backdrop. Centered, with scale and fade transitions. Nested dialogs stack with an offset and scale down |
| `BaseDialog.Title` | `<h2>` | The heading that names the dialog (`text-xl font-semibold`) |
| `BaseDialog.Description` | `<p>` | Describes the dialog to assistive technology |
| `BaseDialog.Close` | `<button>` | Closes the dialog |

Every part takes `className` and `render`. `Trigger` and `Close` also take `nativeButton` (set it to `false` when `render` doesn't render a `<button>`).

`BaseDialog.Root` props:

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `open` / `defaultOpen` | `boolean` | `false` | Controlled / initial open state |
| `onOpenChange` | `(open, event) => void` | | Called with the new state and the DOM event that changed it (`undefined` when changed from code) |
| `onOpenChangeComplete` | `(open) => void` | | Called after the open or close transition ends |
| `modal` | `boolean \| "trap-focus"` | `true` | `true` traps focus, locks page scroll and blocks outside pointer input. `"trap-focus"` only traps focus. `false` leaves the page usable |
| `disablePointerDismissal` | `boolean` | `false` | Keeps the dialog open on outside presses |
| `handle` | `DialogHandle<Payload>` | | Connects triggers outside the dialog and opens it from code (see below) |
| `triggerId` / `defaultTriggerId` | `string \| null` | | The trigger a controlled / initially open dialog belongs to |
| `children` | `ReactNode \| ({ payload }) => ReactNode` | | The parts, or a function that gets the payload of the trigger that opened the dialog |

`BaseDialog.Popup` props:

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `size` | `"lg" \| "md" \| "sm" \| "xs"` | `"md"` | Width: `xs` 288px, `sm` 320px, `md` 384px, `lg` 512px. Never wider than the viewport. Other widths go through `className` |
| `initialFocus` | `DialogFocusTarget` | `true` | The element focused on open: `true` (first tabbable element), `false` (don't move focus), a ref, or a function of the interaction type (`"mouse"`, `"touch"`, `"pen"`, `"keyboard"`) |
| `finalFocus` | `DialogFocusTarget` | `true` | The element focused on close. `true` is the trigger |
| `container` | `HTMLElement \| ShadowRoot \| RefObject \| null` | `<body>` | Where the popup is portaled to |
| `keepMounted` | `boolean` | `false` | Keeps the popup in the DOM while closed |
| `backdrop` | `boolean` | `true` | Set to `false` for no backdrop. Nested dialogs never render one |
| `renderBackdrop` | `RenderProp<"div", DialogBackdropState>` | | Style or replace the backdrop: a fixed full-screen black overlay (`opacity-20`, `dark:opacity-70`) with a fade transition. A `className` on the element wins over the kit's conflicting classes (`<div className="opacity-50" />`). A function gets the kit's classes in `props.className` |
| `render` | `RenderProp<"div", DialogPopupState>` | | The state is `{ open, nested, nestedDialogOpen }` |

Data attributes: the popup and backdrop have `data-open` / `data-closed` and `data-starting-style` / `data-ending-style` during transitions. The popup also has `data-nested` (inside another dialog) and `data-nested-dialog-open` (a dialog inside it is open).

**Nested dialogs:** put a `BaseDialog` inside another one's `Popup`. It stacks on top, and the outer popup gets a light overlay while the inner one is open.
