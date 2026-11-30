# @omer-x/tailwind-ui-kit

Colorless React components built on [Base UI](https://base-ui.com) and [Tailwind CSS v4](https://tailwindcss.com). They handle structure and behavior: sizing, spacing, focus, transitions, loading states and form wiring. **Your app decides how they look.**

> **Status:** under active development. The API may change between versions.

## Principles

Read these before using or changing any component.

1. **Colorless bases.** Components ship without colors, background colors, border colors or any theme. You give them your look by wrapping them once in your app and using the wrapper everywhere.
2. **Everything is styleable.** Each component accepts `className`, and sub-parts are exposed through `render*` props (`renderLabel`, `renderErrors`, `renderThumb`, …). A `render` prop accepts an element or a function, exactly like [Base UI's `render`](https://base-ui.com/react/handbook/composition).
3. **Style states with data attributes.** Base UI sets attributes such as `data-disabled`, `data-checked` and `data-starting-style`. Target them with Tailwind variants (`data-disabled:opacity-50`).
4. **Naming.** `Base*` components are meant to be wrapped and themed. `Just*` components are bare elements that only add a `render` prop. Unprefixed components are layout and composition helpers.
5. **Client components.** All components are client components.
6. **Short for the common case, without losing power.** Each component is designed on its own: parts that always go together are combined, and Base UI's full capabilities stay available through props or optional parts.
7. **Never import Base UI in apps.** Base UI is an implementation detail and may be replaced someday. Apps use the kit's components only. If something you need isn't covered yet, add it to the kit instead of importing `@base-ui/react` (progress is tracked in #56).

## Installation

```sh
npm install @omer-x/tailwind-ui-kit
```

Peer dependencies:

```sh
npm install react@19 react-dom@19 tailwindcss@4 @base-ui/react@1 \
  @fortawesome/react-fontawesome@3 @fortawesome/free-solid-svg-icons@7 @fortawesome/free-brands-svg-icons@7
```

`BaseFormField` also needs [`zod`](https://zod.dev) for its `schema` prop.

## Setup

### 1. Let Tailwind scan the package

Tailwind v4 does not scan `node_modules`, so the classes used inside the components won't be generated unless you add an `@source` line to your global CSS. The path is relative to the CSS file:

```css
/* src/app/globals.css */
@import "tailwindcss";
@source "../../node_modules/@omer-x/tailwind-ui-kit";
```

Some components use the `dark:` variant (e.g. `DialogBackdrop`). They follow whatever `dark` variant your app defines.

### 2. Load Font Awesome's CSS

`BaseButton`'s loading spinner uses Font Awesome's animation classes. If you turned off automatic CSS injection (common in Next.js), import the stylesheet yourself:

```tsx
// src/app/layout.tsx
import "@fortawesome/fontawesome-svg-core/styles.css";
import { config } from "@fortawesome/fontawesome-svg-core";

config.autoAddCss = false;
```

### 3. Your bundler must support CSS modules

The ripple effect imports a CSS module from `node_modules`. Next.js and Vite handle this out of the box.

## Theming: wrap once, use everywhere

Create your themed versions in your app and import those instead of the base components:

```tsx
// src/components/Button.tsx
"use client";
import { BaseButton } from "@omer-x/tailwind-ui-kit/button";
import { cn } from "cn";
import type { ComponentProps } from "react";

type ButtonProps = ComponentProps<typeof BaseButton> & {
  variant?: "primary" | "secondary",
};

const Button = ({ variant = "primary", className, ...props }: ButtonProps) => (
  <BaseButton
    {...props}
    className={cn({
      "bg-blue-600 text-white hover:bg-blue-700 focus-visible:outline-blue-600": variant === "primary",
      "bg-neutral-200 text-neutral-900 hover:bg-neutral-300 focus-visible:outline-neutral-500": variant === "secondary",
    }, "data-disabled:opacity-50", className)}
  />
);

export default Button;
```

## Components

There is no root entry point. Import from the subpaths below.

### `@omer-x/tailwind-ui-kit/button`

#### `BaseButton`

A Base UI [`Button`](https://base-ui.com/react/components/button) with sizes, a loading spinner and a ripple effect on click.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `size` | `"lg" \| "md" \| "sm" \| "xs"` | `"md"` | Height, padding, font size and gap |
| `pending` | `boolean` | `false` | Shows a spinner before the children and keeps the button focusable |
| …rest | Base UI `Button` props | | `disabled`, `focusableWhenDisabled`, `type`, `onClick`, `render`, … |

- Children are laid out with flex and a size-based gap, so icons and text line up without extra markup.
- With `type="submit"` inside a form, the button disables itself while the form is submitting and sets `data-submitting`.
- The ripple uses `bg-current`, so it follows the button's text color. It is skipped when `onClick` calls `preventDefault()`.

```tsx
<Button size="sm" pending={isSaving}>Save</Button>
```

### `@omer-x/tailwind-ui-kit/form`

#### `BaseInput`

A plain `<input>` with sizes, rounded corners and a transparent outline ready for focus styles. It accepts all input props plus `render`.

| Prop | Type | Default |
|------|------|---------|
| `size` | `"lg" \| "md" \| "sm" \| "xs"` | `"md"` |

```tsx
<BaseInput name="email" className="border border-neutral-300 focus:outline-blue-500" />
```

#### `BaseSwitch`

A Base UI [`Switch`](https://base-ui.com/react/components/switch) with its label. It submits `"true"` / `"false"` by default, so its value always appears in form data.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `label` | `ReactNode` | | Text next to the switch (required) |
| `renderThumb` | render prop | | Style the thumb |
| `value` | `string` | `"true"` | Submitted when checked |
| `uncheckedValue` | `string` | `"false"` | Submitted when unchecked |
| …rest | Base UI `Switch.Root` props | | `name`, `checked`, `defaultChecked`, `onCheckedChange`, … |

```tsx
<BaseSwitch
  name="active"
  label="Active"
  className="rounded-full bg-neutral-300 data-checked:bg-blue-600"
  renderThumb={<span className="rounded-full bg-white" />}
/>
```

#### `BaseForm`

A Base UI [`Form`](https://base-ui.com/react/components/form) connected to an action through React's `useActionState`. It works with Next.js server actions or any async function.

| Prop | Type | Description |
|------|------|-------------|
| `action` | `(state: unknown, formData: FormData) => Promise<Record<string, string>>` | Handles the submission and returns messages (see below). Return `{}` when there is nothing to show |
| `messages` | `Record<string, string>` | Maps returned message values (e.g. translation keys) to display text |
| `renderMessages` | render prop | Renders each form-level message |
| `defaultValues` | `Record<string, unknown>` | Initial values, used by `onlyDirty` |
| `onlyDirty` | `boolean` | Submit only the fields whose value differs from `defaultValues` |
| `onStateChange` | `(state: Record<string, string>) => void` | Called whenever the action returns a new result |
| …rest | `<form>` props | Except `action` |

**How the action's result is used:**

- A key that matches the `name` of a `BaseFormField` inside the form becomes **that field's error**.
- Every other key becomes a **form-level message**, rendered at the top of the form through `renderMessages`.
- If a form-level key is wrapped in brackets, e.g. `[success]`, the message element gets `data-message-type="success"`. Other keys get `data-message-type="default"`. Use this to style message types.
- Each value is looked up in `messages` first (the field's own `messages`, then the form's). If it isn't found, the raw value is shown.

```tsx
// actions.ts
"use server";
export async function saveProfile(_state: unknown, formData: FormData) {
  const name = formData.get("name");
  if (!name) return { name: "required" };          // field error on "name"
  if (await isTaken(name)) return { form: "name_taken" }; // form-level message
  await save(name);
  return { "[success]": "saved" };                 // data-message-type="success"
}
```

```tsx
<BaseForm
  action={saveProfile}
  messages={{ required: "This field is required", name_taken: "Name is taken", saved: "Saved!" }}
  renderMessages={<div className="rounded p-3 data-[message-type=success]:bg-green-100 data-[message-type=default]:bg-red-100" />}
  className="flex flex-col gap-4"
>
  <FormField name="name" label="Name" schema={z.string().min(2)} />
  <Button type="submit">Save</Button>
</BaseForm>
```

Forms can be nested. A submit inside an inner form does not submit the outer one.

#### `BaseFormField`

A Base UI [`Field`](https://base-ui.com/react/components/field) made of a label, a control and error messages. It reads native validation constraints (`required`, `minLength`, `max`, `pattern`, …) from a Zod schema.

| Prop | Type | Description |
|------|------|-------------|
| `name` | `string` | Field name. It also links server errors returned by `BaseForm`'s action |
| `schema` | `ZodType` | Source of the HTML constraints applied to the control |
| `label` | `string` | Label text. No label is rendered when omitted |
| `control` | render prop | The input to render. Defaults to a plain `<input>`. Pass your themed input here |
| `renderLabel` | render prop | Style the label |
| `renderErrors` | render prop | Style client-side and server-side error messages |
| `clientSideErrors` | `Partial<Record<keyof ValidityState, string \| (payload) => string>>` | Messages for browser validity states (`valueMissing`, `tooShort`, `rangeOverflow`, …). A function receives the related constraint value (e.g. the minimum length) |
| `messages` | `Record<string, string>` | Field-level translations for server errors. These take priority over `BaseForm`'s `messages` |
| `className` | `string` | Classes for the field root (a flex column by default) |

```tsx
<BaseFormField
  name="username"
  label="Username"
  schema={z.string().min(3).max(20)}
  control={<Input />}
  renderErrors={<p className="text-sm text-red-600" />}
  clientSideErrors={{
    valueMissing: "Required",
    tooShort: min => `At least ${min} characters`,
  }}
/>
```

### `@omer-x/tailwind-ui-kit/dialog`

Styling pieces for Base UI's [`Dialog`](https://base-ui.com/react/components/dialog). Pass them to its parts through `render`.

> For now this is the one place where an app has to import Base UI directly. Wrapping all dialog parts is tracked in #52.

| Component | Use with | What it provides |
|-----------|----------|------------------|
| `DialogBackdrop` | `Dialog.Backdrop` | Fixed full-screen dim overlay (lighter in light mode, darker in dark mode) with a fade transition |
| `AnimatedPopup` | `Dialog.Popup` | A centered, fixed-width (`w-96`, never wider than the viewport) popup with scale and fade transitions. Nested dialogs stack with an offset and scale-down |
| `DialogTitle` | `Dialog.Title` | Title typography (`text-xl font-semibold`) |

```tsx
import { Dialog } from "@base-ui/react/dialog";
import { AnimatedPopup, DialogBackdrop, DialogTitle } from "@omer-x/tailwind-ui-kit/dialog";

<Dialog.Root>
  <Dialog.Trigger render={<Button />}>Open</Dialog.Trigger>
  <Dialog.Portal>
    <Dialog.Backdrop render={<DialogBackdrop />} />
    <Dialog.Popup render={<AnimatedPopup className="rounded-lg bg-white p-6 shadow-lg" />}>
      <Dialog.Title render={<DialogTitle />}>Delete item?</Dialog.Title>
      <Dialog.Close render={<Button />}>Cancel</Dialog.Close>
    </Dialog.Popup>
  </Dialog.Portal>
</Dialog.Root>
```

### `@omer-x/tailwind-ui-kit/layout`

#### `Container`

Tailwind's `container`, centered with horizontal padding (`container mx-auto px-3`). Accepts `className` and `children`.

### `@omer-x/tailwind-ui-kit/page`

#### `Pagination`

Pagination built from links. It shows previous/next arrows, the first and last pages, up to two pages on each side of the current one, and ellipses for gaps. Each link points to `?page=N`, and page 1 has no `page` parameter.

| Prop | Type | Description |
|------|------|-------------|
| `totalItems` | `number` | Total number of items |
| `itemsPerPage` | `number` | Items per page |
| `currentPage` | `number` | Current page, starting at 1 |
| `queryParams` | `Record<string, unknown>` | Other query parameters to keep in every link (e.g. filters) |
| `renderLink` | render prop | Renders a page link (an `<a>` with `href`). Use it for your router's link component |
| `renderButton` | render prop | Renders the current page, ellipses and disabled arrows (a disabled `<button>`) |

```tsx
import Link from "next/link";

<Pagination
  totalItems={total}
  itemsPerPage={20}
  currentPage={page}
  queryParams={{ q: search }}
  renderLink={props => <Link {...props} href={props.href!} className="px-3 py-1 hover:underline" />}
  renderButton={<button className="px-3 py-1 font-bold disabled:opacity-50" />}
/>
```

### `@omer-x/tailwind-ui-kit/table`

#### `Tdx`

A `<td>` whose content is cut to a single line with an ellipsis instead of widening the column. Accepts `className` and `children`.

```tsx
<tr>
  <Tdx className="max-w-48">{longDescription}</Tdx>
</tr>
```

### `@omer-x/tailwind-ui-kit/utils`

#### `cn` (deprecated)

Kept for backward compatibility. Import from the [`cn`](https://www.npmjs.com/package/cn) package directly instead:

```ts
import { cn } from "cn";
```

## Development

```sh
npm run dev     # Storybook on http://localhost:3000
npm test        # Vitest with coverage
npm run lint
npm run build   # tsdown → dist/
```

Contributor and agent guidelines live in [`AGENTS.md`](./AGENTS.md) and [`ai/`](./ai).

## License

MIT
