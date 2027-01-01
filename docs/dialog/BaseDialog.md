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

The parts are reached with dot notation (`BaseDialog.Popup`), which works in server components too. Function props (render functions, handlers such as `onValueChange`) can only be passed from a client component, e.g. your app's themed wrapper.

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
| `onOpenChange` | `(open, event, trigger) => void` | | Called with the new state, the DOM event that changed it (`undefined` when changed from code) and the trigger element it was opened from (`undefined` when no trigger opened it). Use `trigger.id` to set a controlled `triggerId` |
| `onOpenChangeComplete` | `(open) => void` | | Called after the open or close transition ends |
| `modal` | `boolean \| "trap-focus"` | `true` | `true` traps focus, locks page scroll and blocks outside pointer input. `"trap-focus"` only traps focus. `false` leaves the page usable |
| `disablePointerDismissal` | `boolean` | `false` | Keeps the dialog open on outside presses |
| `handle` | `DialogHandle<Payload>` | | Connects triggers outside the dialog and opens it from code (see below) |
| `triggerId` / `defaultTriggerId` | `string \| null` | | The trigger a controlled / initially open dialog belongs to |
| `children` | `ReactNode \| ({ payload }) => ReactNode` | | The parts, or a function that gets the payload of the trigger that opened the dialog |

**Several triggers on a controlled dialog.** Keep the trigger's id with the open state, from `onOpenChange`'s third argument:

```tsx
const [open, setOpen] = useState(false);
const [triggerId, setTriggerId] = useState<string | null>(null);

<BaseDialog.Root
  open={open}
  triggerId={triggerId}
  onOpenChange={(open, event, trigger) => {
    setOpen(open);
    setTriggerId(trigger?.id ?? null);
  }}
>
  <BaseDialog.Trigger id="edit-alpha">Edit Alpha</BaseDialog.Trigger>
  <BaseDialog.Trigger id="edit-beta">Edit Beta</BaseDialog.Trigger>
  …
</BaseDialog.Root>
```

For triggers elsewhere on the page, or to pass each one's data to the dialog, use a `handle` and `payload` instead.

`BaseDialog.Popup` props:

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `size` | `"lg" \| "md" \| "sm" \| "xs"` | `"md"` | Width: `xs` 288px, `sm` 320px, `md` 384px, `lg` 512px. Never wider than the viewport. Other widths go through `className` |
| `initialFocus` | `DialogFocusTarget` | `true` | The element focused on open: `true` (first tabbable element), `false` (don't move focus), a ref, or a function of the interaction type (`"mouse"`, `"touch"`, `"pen"`, `"keyboard"`) |
| `finalFocus` | `DialogFocusTarget` | `true` | The element focused on close. `true` is the trigger |
| `container` | `HTMLElement \| ShadowRoot \| RefObject \| null` | `<body>` | Where the popup is portaled to |
| `keepMounted` | `boolean` | `false` | Keeps the popup in the DOM while closed |
| `backdrop` | `boolean` | `true` | Set to `false` for no backdrop. Nested dialogs never render one |
| `renderBackdrop` | `RenderProp<"div", DialogBackdropState>` | | Style or replace the backdrop: a fixed full-screen black overlay (`z-50`, `opacity-20`, `dark:opacity-70`) with a fade transition. A `className` on the element wins over the kit's conflicting classes (`<div className="opacity-50" />`). A function gets the kit's classes in `props.className` |
| `render` | `RenderProp<"div", DialogPopupState>` | | The state is `{ open, nested, nestedDialogOpen }` |

Data attributes: the popup and backdrop have `data-open` / `data-closed` and `data-starting-style` / `data-ending-style` during transitions. The popup also has `data-nested` (inside another dialog) and `data-nested-dialog-open` (a dialog inside it is open).

**Default classes.** A `className` replaces the kit's conflicting classes (`cn` merges them), and keeps the rest:

| Element | Kit classes | Notes |
|---------|-------------|-------|
| Popup | `fixed z-50 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -mt-8`, the `size` width, `max-w-[calc(100vw-3rem)]`, `transition-all duration-150`, `scale-90 opacity-0` while starting / ending | Sits 2rem above the center (`-mt-8`): add `mt-0` to center it exactly. Leave `translate-*`, `scale-*`, `top-*` / `left-*` and `transition-*` alone, they center it, stack nested dialogs and animate it. No colors, padding, border or radius: add your own |
| Backdrop (`renderBackdrop`) | `fixed inset-0 z-50 min-h-dvh bg-black opacity-20 dark:opacity-70`, `transition-all duration-150`, `opacity-0` while starting / ending | The opacity is separate from the color. A `bg-slate-900` or `bg-black/50` stays at `opacity-20` (`dark:opacity-70`): set `opacity-*` and `dark:opacity-*` too, e.g. `<div className="bg-slate-900 opacity-50 dark:opacity-80" />`. A color with its own alpha would be faded twice, so turn the opacity off: `<div className="bg-backdrop opacity-100 dark:opacity-100" />`. Without a `dark` variant of your own, Tailwind's follows the system setting, so a light-only app gets the darker backdrop too: add `dark:opacity-20` |

**Nested dialogs:** put a `BaseDialog` inside another one's `Popup`. It stacks on top, and the outer popup gets a light overlay while the inner one is open.
