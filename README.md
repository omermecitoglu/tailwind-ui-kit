# @omer-x/tailwind-ui-kit

Colorless React components built on [Base UI](https://base-ui.com) and [Tailwind CSS v4](https://tailwindcss.com). They handle structure and behavior: sizing, spacing, focus, transitions, loading states and form wiring. **Your app decides how they look.**

> **Status:** under active development. The API may change between versions.

## Principles

Read these before using or changing any component.

1. **Colorless bases.** Components ship without colors, background colors, border colors or any theme. You give them your look by wrapping them once in your app and using the wrapper everywhere.
2. **Everything is styleable.** Each component accepts `className`, and sub-parts are exposed through `render*` props (`renderLabel`, `renderErrors`, `renderThumb`, …). A `render` prop accepts an element, or a function that gets the props to spread and the component's state: `(props, state) => <a {...props} />` (the kit's [`RenderProp`](docs/utils/RenderProp.md) type).
3. **Style states with data attributes.** Components set attributes such as `data-disabled`, `data-checked` and `data-starting-style`. Target them with Tailwind variants (`data-disabled:opacity-50`). They are part of the kit's API and stay the same if Base UI is replaced.
4. **Naming.** `Base*` components are meant to be wrapped and themed. `Just*` components are bare elements that only add a `render` prop. Unprefixed components are layout and composition helpers.
5. **Client components.** All components are client components.
6. **Short for the common case, without losing power.** Each component is designed on its own: parts that always go together are combined, and Base UI's full capabilities stay available through props or optional parts.
7. **Never import Base UI in apps.** Base UI is an implementation detail and may be replaced someday. Apps use the kit's components only, and the kit's types never name Base UI types. To build your own component with a `render` prop, use the kit's [`useRender`](docs/utils/useRender.md) and [`mergeProps`](docs/utils/mergeProps.md). If something you need isn't covered yet, add it to the kit instead of importing `@base-ui/react`. The one exception is Base UI's app-level setup providers, [`DirectionProvider`](https://base-ui.com/react/utils/direction-provider) (RTL) and [`CSPProvider`](https://base-ui.com/react/utils/csp-provider) (a nonce for inline tags). Import them from `@base-ui/react` once, at the root of the app. They only configure Base UI, so the kit doesn't wrap them.

## Installation

> Upgrading from `1.0.0-alpha.18`? See [`MIGRATION.md`](./MIGRATION.md) (also in `node_modules/@omer-x/tailwind-ui-kit/MIGRATION.md`).

```sh
npm install @omer-x/tailwind-ui-kit
```

Peer dependencies:

```sh
npm install react@19 react-dom@19 tailwindcss@4 @base-ui/react@1 zod@4
```

`BaseForm` needs [`@omer-x/next-form-actions`](https://github.com/omermecitoglu/next-form-actions) v2 for its action and result types, and `BaseField` / `BaseFormField` need [`zod`](https://zod.dev) v4 for their `schema` prop.

## Setup

Tailwind v4 does not scan `node_modules`, so the classes used inside the components won't be generated unless you add an `@source` line to your global CSS. The path is relative to the CSS file:

```css
/* src/app/globals.css */
@import "tailwindcss";
@source "../../node_modules/@omer-x/tailwind-ui-kit/dist";
```

That's the only setup. The kit ships no CSS files: everything, including the ripple animation, is Tailwind utilities.

Some components use the `dark:` variant (e.g. the backdrop of `BaseDialog.Popup`). They follow whatever `dark` variant your app defines.

### Stacking

The floating parts are portaled to the end of `<body>` and get these z-indexes:

| Layer | z-index |
|---|---|
| Dialogs, alert dialogs and drawers (backdrop, popup / viewport) | `z-50` |
| Tooltips, popovers, preview cards, menus, select / combobox / autocomplete lists, navigation menu | `z-50` |
| Toasts (viewport and anchored toasts) | `z-60` |

Within the same z-index, the part opened last paints on top, so a tooltip or menu opened from a dialog shows above it. Toasts stay above dialogs, so a toast shown from a form in a modal isn't dimmed by its backdrop.

Keep your app's own positioned layers (sticky headers, sidebars, …) **below `z-50`**, or they cover open dialogs. To change a layer, pass a `z-*` class: `className` on a popup, `renderBackdrop` / `renderViewport` on a dialog or drawer, `positionerClassName` / `renderPositioner` on a positioned popup.

### Reduced motion

When the user asks for less motion (`prefers-reduced-motion`), popups, panels, toasts and indicators change at once instead of moving or fading, and buttons show no ripples. Only color transitions stay. To keep a transition, pass your own `motion-reduce:transition-*` class.

### High contrast

In forced-colors mode (e.g. Windows contrast themes) the browser overrides your colors, so a `data-highlighted:bg-*` class no longer shows which item is highlighted. Menu, select, combobox and autocomplete items get an outline while highlighted in that mode. You don't need to add anything.

## Theming: wrap once, use everywhere

Create your themed versions in your app and import those instead of the base components:

```tsx
// src/components/Button.tsx
"use client";
import { BaseButton } from "@omer-x/tailwind-ui-kit/button";
import { cn } from "cn";
import Spinner from "./Spinner";
import type { ComponentProps } from "react";

type ButtonProps = ComponentProps<typeof BaseButton> & {
  variant?: "primary" | "secondary",
};

const Button = ({ variant = "primary", className, ...props }: ButtonProps) => (
  <BaseButton
    {...props}
    spinner={<Spinner />} // your app's icon; the kit bundles no icons
    className={cn({
      "bg-blue-600 text-white hover:bg-blue-700 focus-visible:outline-blue-600": variant === "primary",
      "bg-neutral-200 text-neutral-900 hover:bg-neutral-300 focus-visible:outline-neutral-500": variant === "secondary",
    }, "data-disabled:opacity-50", className)}
  />
);

export default Button;
```

## Components

There is no root entry point. Import from the subpaths below. Each component has its own page under [`docs/`](./docs), which ships with the package (`node_modules/@omer-x/tailwind-ui-kit/docs/`).

### `@omer-x/tailwind-ui-kit/button`

- [`BaseButton`](docs/button/BaseButton.md) — A Base UI [`Button`](https://base-ui.com/react/components/button) with sizes, a pending state and a ripple effect on click
- [`BaseToggle`](docs/button/BaseToggle.md) — A Base UI [`Toggle`](https://base-ui.com/react/components/toggle)
- [`BaseToggleGroup`](docs/button/BaseToggleGroup.md) — A Base UI [`Toggle Group`](https://base-ui.com/react/components/toggle-group)

### `@omer-x/tailwind-ui-kit/form`

- [`BaseInput`](docs/form/BaseInput.md) — A plain `<input>` with sizes, rounded corners and a transparent outline ready for focus styles
- [`BaseSwitch`](docs/form/BaseSwitch.md) — A Base UI [`Switch`](https://base-ui.com/react/components/switch) with its label
- [`BaseCheckbox`](docs/form/BaseCheckbox.md) — A Base UI [`Checkbox`](https://base-ui.com/react/components/checkbox) with its label
- [`BaseCheckboxGroup`](docs/form/BaseCheckboxGroup.md) — A Base UI [`Checkbox Group`](https://base-ui.com/react/components/checkbox-group)
- [`BaseRadioGroup`](docs/form/BaseRadioGroup.md) — A Base UI [`Radio Group`](https://base-ui.com/react/components/radio-group)
- [`BaseRadio`](docs/form/BaseRadio.md) — A Base UI [`Radio`](https://base-ui.com/react/components/radio-group) with its label, for use inside `BaseRadioGroup`
- [`BaseFieldset`](docs/form/BaseFieldset.md) — A Base UI [`Fieldset`](https://base-ui.com/react/components/fieldset)
- [`BaseForm`](docs/form/BaseForm.md) — A Base UI [`Form`](https://base-ui.com/react/components/form) connected to an action through React's `useActionState`
- [`useFormMessages`](docs/form/useFormMessages.md) — Returns the form-level messages of the latest result of the surrounding `BaseForm`, already passed through `formatMessage`
- [`useFormSubmission`](docs/form/useFormSubmission.md) — Returns the pending state and the latest result of the surrounding `BaseForm`
- [`BaseField`](docs/form/BaseField.md) — A Base UI [`Field`](https://base-ui.com/react/components/field) built from parts (label, description, control, errors, items, validity) in any order
- [`useFieldConstraints`](docs/form/useFieldConstraints.md) — Returns the native constraints read from the surrounding `BaseField`'s schema, for controls that aren't a single `<input>`; `getFieldConstraints(schema)` reads them in a server component
- [`BaseFormField`](docs/form/BaseFormField.md) — A Base UI [`Field`](https://base-ui.com/react/components/field) made of a label, a control and error messages, built on `BaseField`
- [`BaseAutocomplete`](docs/form/BaseAutocomplete.md) — A Base UI [`Autocomplete`](https://base-ui.com/react/components/autocomplete)
- [`BaseCombobox`](docs/form/BaseCombobox.md) — A Base UI [`Combobox`](https://base-ui.com/react/components/combobox), grouped or not, single or multiple, with an optional "create" option
- [`BaseSelect`](docs/form/BaseSelect.md) — A Base UI [`Select`](https://base-ui.com/react/components/select)
- [`BaseSlider`](docs/form/BaseSlider.md) — A Base UI [`Slider`](https://base-ui.com/react/components/slider)
- [`BaseNumberField`](docs/form/BaseNumberField.md) — A Base UI [`Number Field`](https://base-ui.com/react/components/number-field) with increment / decrement buttons and an optional scrub area, sized like `BaseInput`
- [`BaseOTPField`](docs/form/BaseOTPField.md) — A Base UI [`OTP Field`](https://base-ui.com/react/components/otp-field) for one-time codes: one slot per character, optional groups with a separator, sized like `BaseInput`
- [`BaseDateTimePicker`](docs/form/BaseDateTimePicker.md) — A `datetime-local` input that shows local time and submits an ISO 8601 instant, sized like `BaseInput`

### `@omer-x/tailwind-ui-kit/dialog`

- [`BaseDialog`](docs/dialog/BaseDialog.md) — A Base UI [`Dialog`](https://base-ui.com/react/components/dialog) made of a few parts
- [`createDialogHandle`](docs/dialog/createDialogHandle.md) — Opens one dialog from triggers anywhere on the page, or from code
- [`BaseAlertDialog`](docs/dialog/BaseAlertDialog.md) — A Base UI [`Alert Dialog`](https://base-ui.com/react/components/alert-dialog)
- [`createAlertDialogHandle`](docs/dialog/createAlertDialogHandle.md) — `createDialogHandle` for alert dialogs
- [`BaseDrawer`](docs/dialog/BaseDrawer.md) — A Base UI [`Drawer`](https://base-ui.com/react/components/drawer): a panel that slides in from an edge, with swipe-to-dismiss
- `createDrawerHandle` — `createDialogHandle` for drawers (see [`BaseDrawer`](docs/dialog/BaseDrawer.md))

### `@omer-x/tailwind-ui-kit/menu`

- [`BaseContextMenu`](docs/menu/BaseContextMenu.md) — A Base UI [`Context Menu`](https://base-ui.com/react/components/context-menu)
- [`BaseMenu`](docs/menu/BaseMenu.md) — A Base UI [`Menu`](https://base-ui.com/react/components/menu)
- [`createMenuHandle`](docs/menu/createMenuHandle.md) — Opens one menu from triggers anywhere on the page, or from code
- [`BaseMenubar`](docs/menu/BaseMenubar.md) — A Base UI [`Menubar`](https://base-ui.com/react/components/menubar)

### `@omer-x/tailwind-ui-kit/overlay`

- [`BasePopover`](docs/overlay/BasePopover.md) — A Base UI [`Popover`](https://base-ui.com/react/components/popover)
- [`createPopoverHandle`](docs/overlay/createPopoverHandle.md) — Opens one popover from triggers anywhere on the page, or from code
- [`BasePreviewCard`](docs/overlay/BasePreviewCard.md) — A Base UI [`Preview Card`](https://base-ui.com/react/components/preview-card)
- [`createPreviewCardHandle`](docs/overlay/createPreviewCardHandle.md) — Opens one preview card from links anywhere on the page, or from code
- [`BaseTooltip`](docs/overlay/BaseTooltip.md) — A Base UI [`Tooltip`](https://base-ui.com/react/components/tooltip)
- [`createTooltipHandle`](docs/overlay/createTooltipHandle.md) — Opens one tooltip from triggers anywhere on the page, or from code

### `@omer-x/tailwind-ui-kit/providers`

- [`TooltipProvider`](docs/providers/TooltipProvider.md) — Shares the hover delay between the tooltips inside it
- [`ToastProvider`](docs/providers/ToastProvider.md) — Holds the toasts of the app (or a part of it)
- [`DrawerProvider`](docs/providers/DrawerProvider.md) — Lets the drawer indent effect know whether a drawer is open

For RTL and CSP, use Base UI's own `DirectionProvider` and `CSPProvider` (see principle 7).

### `@omer-x/tailwind-ui-kit/navigation`

- [`BaseNavigationMenu`](docs/navigation/BaseNavigationMenu.md) — A Base UI [`Navigation Menu`](https://base-ui.com/react/components/navigation-menu)
- [`BaseTabs`](docs/navigation/BaseTabs.md) — A Base UI [`Tabs`](https://base-ui.com/react/components/tabs)

### `@omer-x/tailwind-ui-kit/disclosure`

- [`BaseAccordion`](docs/disclosure/BaseAccordion.md) — A Base UI [`Accordion`](https://base-ui.com/react/components/accordion)
- [`BaseCollapsible`](docs/disclosure/BaseCollapsible.md) — A Base UI [`Collapsible`](https://base-ui.com/react/components/collapsible)

### `@omer-x/tailwind-ui-kit/display`

- [`BaseAvatar`](docs/display/BaseAvatar.md) — A Base UI [`Avatar`](https://base-ui.com/react/components/avatar)
- [`BaseMeter`](docs/display/BaseMeter.md) — A Base UI [`Meter`](https://base-ui.com/react/components/meter)
- [`BaseProgress`](docs/display/BaseProgress.md) — A Base UI [`Progress`](https://base-ui.com/react/components/progress)

### `@omer-x/tailwind-ui-kit/feedback`

- [`BaseToast`](docs/feedback/BaseToast.md) — A Base UI [`Toast`](https://base-ui.com/react/components/toast)
- [`useToast`](docs/feedback/useToast.md) — Shows, updates and closes the toasts of the surrounding `ToastProvider`
- [`createToastManager`](docs/feedback/createToastManager.md) — Creates a toast manager (`ToastManager`, with `add`, `update`, `close` and `promise` as in `useToast`) for code outside React, such as a fetch wrapper

### `@omer-x/tailwind-ui-kit/layout`

- [`BaseScrollArea`](docs/layout/BaseScrollArea.md) — A Base UI [`Scroll Area`](https://base-ui.com/react/components/scroll-area): a native scroll container with custom scrollbars
- [`BaseSeparator`](docs/layout/BaseSeparator.md) — A Base UI [`Separator`](https://base-ui.com/react/components/separator)
- [`BaseToolbar`](docs/layout/BaseToolbar.md) — A Base UI [`Toolbar`](https://base-ui.com/react/components/toolbar): buttons, links and inputs with one tab stop and arrow-key navigation
- [`Container`](docs/layout/Container.md) — Tailwind's `container`, centered with horizontal padding (`container mx-auto px-3`)

### `@omer-x/tailwind-ui-kit/page`

- [`Pagination`](docs/page/Pagination.md) — Pagination inside a `<nav>`
- [`usePagination`](docs/page/usePagination.md) — The logic behind `Pagination`, for a completely custom layout

### `@omer-x/tailwind-ui-kit/table`

- [`TableCell`](docs/table/TableCell.md) — A `<td>` that accepts all `<td>` props (`colSpan`, `rowSpan`, `title`, event handlers, …)
- [`Tdx` (deprecated)](docs/table/Tdx.md) — Use `<TableCell overflow="truncate">` instead

### `@omer-x/tailwind-ui-kit/elements`

- [`Just*` elements](docs/elements/README.md) — Bare HTML elements whose only addition is a `render` prop (`RenderProp<Tag>`)

### `@omer-x/tailwind-ui-kit/hooks`

- [`useRipples`](docs/hooks/useRipples.md) — The ripple effect of `BaseButton` and `BaseToggle`, for your own clickable elements

### `@omer-x/tailwind-ui-kit/utils`

Helpers for building your own components on the kit, so you never import Base UI.

- [`RenderProp`](docs/utils/RenderProp.md) — The type of every `render` and `render*` prop
- [`useRender`](docs/utils/useRender.md) — Renders an element that can be replaced through a `render` prop, with your props merged into it
- [`mergeProps`](docs/utils/mergeProps.md) — Merges props for one element, later ones winning
- [`DistributiveOmit`](docs/utils/DistributiveOmit.md) — `Omit` for union props types such as `BaseButtonProps` and `BaseCheckboxProps`, for typing wrappers
- [`cn` (deprecated)](docs/utils/cn.md) — Kept for backward compatibility

## Development

```sh
npm run dev     # Storybook on http://localhost:3000
npm test        # Vitest with coverage: unit tests and every story (headless Chromium)
npm run lint
npm run build   # tsdown → dist/
```

Contributor and agent guidelines live in [`AGENTS.md`](./AGENTS.md) and [`ai/`](./ai).

## License

MIT
