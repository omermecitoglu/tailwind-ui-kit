# Migrating from 1.0.0-alpha.18 to 1.0.0-alpha.19+

Each breaking change has its own section with before / after code and the reason for it.

- **Mechanical:** a rename or a type change. The compiler points you to every place to fix.
- **Check manually:** behavior changed. Code still compiles, but may act differently.

**This upgrade comes with a second migration.** `BaseForm` now takes actions of [`@omer-x/next-form-actions`](https://github.com/omermecitoglu/next-form-actions) v2, whose result shape changed. Migrate your server actions with [its own guide](https://github.com/omermecitoglu/next-form-actions/blob/main/MIGRATION.md), including code that uses them without `BaseForm` (e.g. `useActionState` in your own components).

**The "check manually" changes**, all in one list, since the compiler won't point you to them:

- [ ] [Submit buttons get the full pending state while their form submits](#submit-buttons-get-the-full-pending-state-while-their-form-submits-check-manually-5)
- [ ] [`md`, `sm` and `xs` buttons are smaller](#md-sm-and-xs-buttons-are-smaller-check-manually-181-190)
- [ ] [`Pagination`: new markup](#pagination-new-markup-check-manually-16)
- [ ] [Dialogs and drawers stack at `z-50`, toasts at `z-60`](#dialogs-and-drawers-stack-at-z-50-toasts-at-z-60-check-manually-130)
- [ ] [Toasts stack by themselves: drop your own animation classes](#toasts-stack-by-themselves-drop-your-own-animation-classes-check-manually-132)
- [ ] [Fields are validated in the browser](#fields-are-validated-in-the-browser-check-manually-65)
- [ ] [`control` is a single `<input>`: other controls move to `children`](#control-is-a-single-input-other-controls-move-to-children-check-manually-139)
- [ ] [Fields in server components take `constraints`, not `schema`](#fields-in-server-components-take-constraints-not-schema-check-manually-146)
- [ ] [`onStateChange` is replaced by `onResult`](#onstatechange-is-replaced-by-onresult-check-manually-62)
- [ ] [Forms no longer reset after submit](#forms-no-longer-reset-after-submit-check-manually-4)
- [ ] [`onlyDirty` sends cleared fields as empty values](#onlydirty-sends-cleared-fields-as-empty-values-check-manually-17)
- [ ] [String format schemas make a field required](#string-format-schemas-make-a-field-required-check-manually-119)

## Setup

### Peer dependencies changed (mechanical, #8, #9, #10)

The kit's peer dependencies are now:

```sh
npm install react@19 react-dom@19 tailwindcss@4 @base-ui/react@1 zod@4 @omer-x/next-form-actions@^2.0.0-alpha.2
```

- `zod` (v4) is declared now. Fields already used it for their `schema` prop, but it wasn't listed (#9).
- `@omer-x/next-form-actions` is new: `BaseForm` takes its actions (see [below](#baseform-takes-a-omer-xnext-form-actions-v2-action-mechanical-10)).
- `clsx` and `tailwind-merge` are no longer peer dependencies. Remove them unless your app uses them itself. If your app merges classes, install [`cn`](https://www.npmjs.com/package/cn) instead (see [Deprecated](#deprecated)):

  ```sh
  npm install cn
  npm uninstall clsx tailwind-merge
  ```
- The Font Awesome packages are gone (see [Button](#font-awesome-is-removed-pass-a-spinner-mechanical-5-8)).

**Why:** the kit imported `zod` without declaring it, and `clsx` + `tailwind-merge` were replaced by the `cn` package, which the kit installs itself.

### Apps no longer import Base UI (mechanical, #56)

Every Base UI component and helper has a kit replacement, so remove `@base-ui/react` imports from your app. The kit's parts and props differ from Base UI's (see each component's page under [`docs/`](./docs)):

| Base UI import | Kit replacement | Entry point |
|---|---|---|
| `@base-ui/react/accordion` | `BaseAccordion` | `/disclosure` |
| `@base-ui/react/alert-dialog` | `BaseAlertDialog` | `/dialog` |
| `@base-ui/react/autocomplete` | `BaseAutocomplete` | `/form` |
| `@base-ui/react/avatar` | `BaseAvatar` | `/display` |
| `@base-ui/react/button` | `BaseButton` | `/button` |
| `@base-ui/react/checkbox` | `BaseCheckbox` | `/form` |
| `@base-ui/react/checkbox-group` | `BaseCheckboxGroup` | `/form` |
| `@base-ui/react/collapsible` | `BaseCollapsible` | `/disclosure` |
| `@base-ui/react/combobox` | `BaseCombobox` | `/form` |
| `@base-ui/react/context-menu` | `BaseContextMenu` | `/menu` |
| `@base-ui/react/dialog` | `BaseDialog` | `/dialog` |
| `@base-ui/react/drawer` | `BaseDrawer` | `/dialog` |
| `@base-ui/react/field` | `BaseField`, `BaseFormField` | `/form` |
| `@base-ui/react/fieldset` | `BaseFieldset` | `/form` |
| `@base-ui/react/form` | `BaseForm` | `/form` |
| `@base-ui/react/input` | `BaseInput` | `/form` |
| `@base-ui/react/menu` | `BaseMenu` | `/menu` |
| `@base-ui/react/menubar` | `BaseMenubar` | `/menu` |
| `@base-ui/react/meter` | `BaseMeter` | `/display` |
| `@base-ui/react/navigation-menu` | `BaseNavigationMenu` | `/navigation` |
| `@base-ui/react/number-field` | `BaseNumberField` | `/form` |
| `@base-ui/react/otp-field` | `BaseOTPField` | `/form` |
| `@base-ui/react/popover` | `BasePopover` | `/overlay` |
| `@base-ui/react/preview-card` | `BasePreviewCard` | `/overlay` |
| `@base-ui/react/progress` | `BaseProgress` | `/display` |
| `@base-ui/react/radio-group` | `BaseRadioGroup`, `BaseRadio` | `/form` |
| `@base-ui/react/scroll-area` | `BaseScrollArea` | `/layout` |
| `@base-ui/react/select` | `BaseSelect` | `/form` |
| `@base-ui/react/separator` | `BaseSeparator` | `/layout` |
| `@base-ui/react/slider` | `BaseSlider` | `/form` |
| `@base-ui/react/switch` | `BaseSwitch` | `/form` |
| `@base-ui/react/tabs` | `BaseTabs` | `/navigation` |
| `@base-ui/react/toast` | `BaseToast`, `ToastProvider`, `useToast` | `/feedback`, `/providers` |
| `@base-ui/react/toggle` | `BaseToggle` | `/button` |
| `@base-ui/react/toggle-group` | `BaseToggleGroup` | `/button` |
| `@base-ui/react/toolbar` | `BaseToolbar` | `/layout` |
| `@base-ui/react/tooltip` | `BaseTooltip`, `TooltipProvider` | `/overlay`, `/providers` |
| `@base-ui/react/use-render` | `useRender`, `RenderProp` | `/utils` |
| `@base-ui/react/merge-props` | `mergeProps` | `/utils` |

The exceptions are `DirectionProvider` and `CSPProvider`: keep importing them from Base UI at your app's root (#54).

The kit folds parts that always go together into one, so the markup gets shorter. The form controls apps use most:

**Checkbox.** The `<label>` and its text are part of `BaseCheckbox`, and the indicator is a prop: it only renders while checked, so drop any `data-unchecked:hidden`. See [`BaseCheckbox`](docs/form/BaseCheckbox.md).

```diff
- <label className="flex items-center gap-2">
-   <Checkbox.Root name="terms" className="size-4 rounded border">
-     <Checkbox.Indicator className="data-unchecked:hidden"><CheckIcon /></Checkbox.Indicator>
-   </Checkbox.Root>
-   I accept the terms
- </label>
+ <BaseCheckbox
+   name="terms"
+   label="I accept the terms"
+   labelClassName="flex items-center gap-2"
+   className="size-4 rounded border"
+   icon={<CheckIcon />}
+ />
```

Style the indicator with `renderIndicator={<span className="…" />}`.

**Combobox.** `BaseCombobox.Popup` brings its portal and positioner, and takes the positioner's props (`sideOffset`, `align`, …). A field label goes to `BaseFormField`'s `label`: `BaseCombobox.Label` names the trigger, not the input. See [`BaseCombobox`](docs/form/BaseCombobox.md).

```diff
- <Field.Root name="fruit">
-   <Field.Label>Fruit</Field.Label>
-   <Combobox.Root items={fruits}>
-     <Combobox.Input />
-     <Combobox.Portal>
-       <Combobox.Positioner sideOffset={4}>
-         <Combobox.Popup className="rounded-md bg-white shadow-lg">
-           <Combobox.List>{fruit => <Combobox.Item key={fruit.id} value={fruit}>{fruit.name}</Combobox.Item>}</Combobox.List>
-         </Combobox.Popup>
-       </Combobox.Positioner>
-     </Combobox.Portal>
-   </Combobox.Root>
- </Field.Root>
+ <BaseFormField name="fruit" label="Fruit" schema={Schema.shape.fruit}>
+   <BaseCombobox.Root items={fruits}>
+     <BaseCombobox.Input />
+     <BaseCombobox.Popup sideOffset={4} className="rounded-md bg-white shadow-lg">
+       <BaseCombobox.List>{fruit => <BaseCombobox.Item key={fruit.id} value={fruit}>{fruit.name}</BaseCombobox.Item>}</BaseCombobox.List>
+     </BaseCombobox.Popup>
+   </BaseCombobox.Root>
+ </BaseFormField>
```

The combobox goes in `BaseFormField`'s `children`, not `control` (see [below](#control-is-a-single-input-other-controls-move-to-children-check-manually-139)). Autocomplete follows the same pattern.

**Select.** The same: `BaseSelect.Popup` brings the portal and positioner, and the kit draws no scroll arrow glyphs (bring your own icon). See [`BaseSelect`](docs/form/BaseSelect.md).

```diff
- <Select.Root items={fruits}>
-   <Select.Trigger>
-     <Select.Value />
-     <Select.Icon><ChevronIcon /></Select.Icon>
-   </Select.Trigger>
-   <Select.Portal>
-     <Select.Positioner>
-       <Select.Popup className="rounded-md bg-white shadow-lg">
-         <Select.List>…</Select.List>
-       </Select.Popup>
-     </Select.Positioner>
-   </Select.Portal>
- </Select.Root>
+ <BaseSelect.Root items={fruits}>
+   <BaseSelect.Trigger>
+     <BaseSelect.Value />
+     <BaseSelect.Icon><ChevronIcon /></BaseSelect.Icon>
+   </BaseSelect.Trigger>
+   <BaseSelect.Popup className="rounded-md bg-white shadow-lg">
+     <BaseSelect.List>…</BaseSelect.List>
+   </BaseSelect.Popup>
+ </BaseSelect.Root>
```

Items keep their anatomy (`Item`, `ItemText`, `ItemIndicator`). For dialogs, see [Dialog](#animatedpopup-dialogbackdrop-and-dialogtitle-are-replaced-by-basedialog-mechanical-52).

**Why:** Base UI is an implementation detail that may be replaced someday, and that must not touch the apps.

## Types

### Props no longer name Base UI types (mechanical, #55)

Component props are now native element props plus the kit's own props, and `render` / `render*` props use the kit's `RenderProp` type. This changes three things:

- `className` and `style` on `BaseButton` and `BaseSwitch` no longer take a function of the state. Use data attributes instead:

  ```diff
  - className={state => (state.disabled ? "opacity-50" : "")}
  + className="data-disabled:opacity-50"
  ```

- Event handlers get React's event types, so `event.preventBaseUIHandler()` is no longer typed.
- Types like `ComponentProps<typeof Button>` or `useRender.ComponentProps<"div">` from `@base-ui/react` are replaced by the kit's types: `RenderProp`, `ButtonState`, `SwitchState` and `FieldState`. To build your own component with a `render` prop, use `useRender` and `mergeProps` from `@omer-x/tailwind-ui-kit/utils`:

  ```diff
  - import { useRender } from "@base-ui/react/use-render";
  - import { mergeProps } from "@base-ui/react/merge-props";
  + import { mergeProps, type RenderProp, useRender } from "@omer-x/tailwind-ui-kit/utils";
  ```

  The kit's `useRender` takes `defaultTagName`, `render`, `props` and `state`.

**Why:** Base UI is an implementation detail. Types that named it tied apps to it, and replacing it would have broken them.

## Compound components

### Compound components are namespaces: the root is `.Root` (mechanical, #104)

Components made of parts (`BaseDialog`, `BaseMenu`, `BaseSelect`, `BaseField`, `BaseTabs`, `BaseToast`, …) are no longer a function with its parts attached. Each one is now a namespace of separate exports, and the component that used to be the namespace itself is its `Root` part. Imports don't change:

```diff
  import { BaseMenu } from "@omer-x/tailwind-ui-kit/menu";

- <BaseMenu>
+ <BaseMenu.Root>
    <BaseMenu.Trigger>Actions</BaseMenu.Trigger>
    <BaseMenu.Popup>
      <BaseMenu.Item>Edit</BaseMenu.Item>
    </BaseMenu.Popup>
- </BaseMenu>
+ </BaseMenu.Root>
```

- Types follow: `ComponentProps<typeof BaseMenu>` becomes `ComponentProps<typeof BaseMenu.Root>`.
- This applies to `BaseAccordion`, `BaseAlertDialog`, `BaseAutocomplete`, `BaseAvatar`, `BaseCollapsible`, `BaseCombobox`, `BaseContextMenu`, `BaseDialog`, `BaseDrawer`, `BaseField`, `BaseMenu`, `BaseMeter`, `BaseNavigationMenu`, `BaseNumberField`, `BaseOTPField`, `BasePopover`, `BasePreviewCard`, `BaseProgress`, `BaseSelect`, `BaseSlider`, `BaseTabs`, `BaseToast`, `BaseToolbar` and `BaseTooltip`.
- `BaseScrollArea` doesn't change: it renders all its parts itself, so it stays a component with its parts attached.
- `BaseMenubar.Menu` is removed. Use `BaseMenu.Root` inside a `BaseMenubar`:

  ```diff
  - import { BaseMenubar } from "@omer-x/tailwind-ui-kit/menu";
  + import { BaseMenu, BaseMenubar } from "@omer-x/tailwind-ui-kit/menu";

    <BaseMenubar>
  -   <BaseMenubar.Menu>
  +   <BaseMenu.Root>
        <BaseMenu.Trigger>File</BaseMenu.Trigger>
        …
  -   </BaseMenubar.Menu>
  +   </BaseMenu.Root>
    </BaseMenubar>
  ```

**Why:** a component with its parts attached ships all of them, so a menu with only items also bundled the submenus, checkbox items, the filter input and the rest. Bundlers drop the parts of a namespace that an app never uses.

## Button

### Font Awesome is removed: pass a `spinner` (mechanical, #5, #8)

The kit no longer depends on Font Awesome. `BaseButton` used to show Font Awesome's spinner while pending; now it shows the `spinner` you pass, and nothing without one. Set it once in your themed wrapper:

```diff
  <BaseButton
    {...props}
+   spinner={<FontAwesomeIcon icon={faSpinner} spinPulse />}
    className={...}
  />
```

You can remove the Font Awesome peer dependencies and the `@fortawesome/fontawesome-svg-core/styles.css` import if your app doesn't use Font Awesome itself.

If your app does use Font Awesome, check that every `@fortawesome/*` package it imports is in its own `package.json`. npm used to install them as the kit's peer dependencies, so an app could import them without declaring them. Those imports now fail with `Cannot find module '@fortawesome/…'`. Install what you use:

```sh
npm install @fortawesome/fontawesome-svg-core @fortawesome/react-fontawesome @fortawesome/free-solid-svg-icons
```

**Why:** the kit needed three peer dependencies and Font Awesome's CSS for one spinner, and apps couldn't choose their own icon.

### Submit buttons get the full pending state while their form submits (check manually, #5)

A submit button inside a submitting form now behaves exactly like `pending`: it shows the spinner, ignores clicks, **keeps keyboard focus**, and sets `aria-busy="true"` and `data-pending`. `pending` itself now really blocks clicks (before, a pending button could still be clicked and submit twice).

`data-submitting` is replaced by `data-pending`:

```diff
- className="data-submitting:opacity-50"
+ className="data-pending:opacity-50"
```

Remove any `pending={isSubmitting}` you wired up by hand for submit buttons of `BaseForm`.

This also covers plain forms with a native action (`<form action={…}>`): the button reads `useFormStatus()` itself. A submit button that showed its own pending state now shows the kit's spinner as well. Drop your own indicator, or make it the button's `spinner` and hide the idle icon while pending:

```diff
  <form action={refresh}>
-   <Button type="submit">
-     <RefreshIcon className={pending ? "animate-spin" : ""} /> {/* pending from useFormStatus() */}
-     Refresh
-   </Button>
+   <Button type="submit" className="group" spinner={<RefreshIcon className="animate-spin" />}>
+     <RefreshIcon className="group-data-pending:hidden" />
+     Refresh
+   </Button>
  </form>
```

An `iconOnly` button needs no `group-data-pending:hidden`: its spinner already replaces the icon.

**Why:** "submitting" and "pending" were two states that looked and behaved differently: a submitting button was disabled with no spinner and lost focus.

### Icon-only buttons: use `iconOnly` (mechanical, #5)

```diff
- <Button className="w-10 px-0"><TrashIcon /></Button>
+ <Button iconOnly aria-label="Delete"><TrashIcon /></Button>
```

`iconOnly` makes the button square at every size, and the types require an `aria-label`. While pending, the spinner replaces the icon.

The props are now a union (text button / `iconOnly` button), so a wrapper typed with a plain `Omit` fails to type-check when it spreads its props (`Type 'boolean | undefined' is not assignable to type 'true'`). This hits every level: your themed wrapper of `BaseButton`, and wrappers of that wrapper. Use [`DistributiveOmit`](docs/utils/DistributiveOmit.md) from `@omer-x/tailwind-ui-kit/utils` instead:

```diff
- type Props = Omit<ComponentProps<typeof Button>, "variant">;
+ type Props = DistributiveOmit<ComponentProps<typeof Button>, "variant">;
```

### `md`, `sm` and `xs` buttons are smaller (check manually, #181, #190)

`BaseButton` and `BaseToggle` shrink at every size but `lg`, including the default `md`. The font sizes stay the same:

| size | before | after |
|---|---|---|
| `md` | `h-10` (40px) | `h-9` (36px) |
| `sm` | `h-9 gap-2 px-3` (36px) | `h-8 gap-1.5 px-3` (32px) |
| `xs` | `h-8 gap-2 px-2.5` (32px) | `h-7 gap-1 px-2` (28px) |

`md` shrank later than the others: it was still `h-10` up to `1.0.0-alpha.71`. `1.0.0-alpha.69` alone had `xs` at `h-6` (24px). It grew to `h-7` because a 20px icon was cramped at 24px (#183).

Buttons are now as tall as `BaseInput` at every size, so remove any `className` height that made them line up. Check places where a `md`, `sm` or `xs` button has to line up with something else of a fixed height. Check icons inside `xs` buttons too: the button stays 28px tall, so an icon taller than that sticks out of it. Use 20px icons (`size-5`) or smaller. To keep the old look in one place, give the button its old height in `className` (e.g. `h-10` for `md`).

**Why:** `sm` and `xs` were too big for dense tables and toolbars. Icon-only `xs` buttons in table rows made those rows taller than the others. A `md` button was 4px taller than a `md` input next to it.

## Page

### `Pagination`: the app builds the links (mechanical, #16)

`queryParams` is removed, and `renderLink` is now a function of the page number. The kit no longer builds URLs, so keep your query parameters and choose the page parameter yourself:

```diff
  <Pagination
    totalItems={total}
    itemsPerPage={20}
    currentPage={page}
-   queryParams={{ q: search }}
-   renderLink={props => <Link {...props} href={props.href!} className="..." />}
+   renderLink={(page, props) => <Link {...props} href={{ pathname: "/products", query: { q: search, page } }} className="..." />}
    renderButton={<button className="..." />}
  />
```

`renderLink` is a function, so a server page can't pass it to `Pagination` (a client component): you get "Functions cannot be passed directly to Client Components". Move it into your own `"use client"` component. See "From a server page" in [`Pagination`](docs/page/Pagination.md).

**Why:** typed hrefs (e.g. next-intl's typed pathnames) can't be built from a string, and the kit put `undefined` and joined arrays into links.

### `Pagination`: new markup (check manually, #16)

- The wrapper is a `<nav aria-label="Pagination">` instead of a `<div>`.
- The current page goes through `renderLink` with `aria-current="page"`, not through `renderButton` as a disabled button. Style it with `aria-[current=page]:` instead of `disabled:`.
- Ellipses are a `<span aria-hidden>` from the new `renderEllipsis`, not disabled buttons. `renderButton` only renders disabled arrows now.
- The arrows have accessible names (`previousLabel` / `nextLabel`).

**Why:** screen readers announced a plain group of buttons and links, with no current page and unnamed arrows.

## Dialog

### `AnimatedPopup`, `DialogBackdrop` and `DialogTitle` are replaced by `BaseDialog` (mechanical, #52)

The dialog entry point now wraps every part, so apps no longer import `@base-ui/react/dialog`. `BaseDialog.Popup` brings its portal and the backdrop that `DialogBackdrop` used to style, and `BaseDialog.Title` has `DialogTitle`'s typography:

```diff
- import { Dialog } from "@base-ui/react/dialog";
- import { AnimatedPopup, DialogBackdrop, DialogTitle } from "@omer-x/tailwind-ui-kit/dialog";
+ import { BaseDialog } from "@omer-x/tailwind-ui-kit/dialog";

- <Dialog.Root>
-   <Dialog.Trigger render={<Button />}>Open</Dialog.Trigger>
-   <Dialog.Portal>
-     <Dialog.Backdrop render={<DialogBackdrop />} />
-     <Dialog.Popup render={<AnimatedPopup className="rounded-lg bg-white p-6 shadow-lg" />}>
-       <Dialog.Title render={<DialogTitle />}>Delete item?</Dialog.Title>
-       <Dialog.Close render={<Button />}>Cancel</Dialog.Close>
-     </Dialog.Popup>
-   </Dialog.Portal>
- </Dialog.Root>
+ <BaseDialog.Root>
+   <BaseDialog.Trigger render={<Button />}>Open</BaseDialog.Trigger>
+   <BaseDialog.Popup className="rounded-lg bg-white p-6 shadow-lg">
+     <BaseDialog.Title>Delete item?</BaseDialog.Title>
+     <BaseDialog.Close render={<Button />}>Cancel</BaseDialog.Close>
+   </BaseDialog.Popup>
+ </BaseDialog.Root>
```

- `Dialog.createHandle()` becomes `createDialogHandle()`. Its `open()` no longer needs an argument.
- `onOpenChange` gets the DOM event instead of Base UI's event details, and the trigger element as a third argument (`eventDetails.trigger` before). A controlled dialog with several triggers reads `trigger.id` from it.
- Portal props (`container`, `keepMounted`) move to `BaseDialog.Popup`. Style the backdrop with its `renderBackdrop` prop, or turn it off with `backdrop={false}`.

**Why:** apps had to import Base UI to build a dialog, which tied them to it.

### Dialogs and drawers stack at `z-50`, toasts at `z-60` (check manually, #130)

`BaseDialog`, `BaseAlertDialog` and `BaseDrawer` had no z-index, so an app's own positioned layer (e.g. a `z-30` sticky header) covered them. Their backdrops, dialog popups and drawer viewports are now `z-50`, like the other floating parts. Select, combobox and autocomplete positioners are now `z-50` too, and toasts moved up to `z-60` to stay above dialogs:

```diff
  <BaseDrawer.Popup
-   renderBackdrop={<div className="z-40" />}
-   renderViewport={<div className="z-50" />}
  >
- <BaseSelect.Popup renderPositioner={<div className="z-50" />}>
+ <BaseSelect.Popup>
```

- Remove the z-index workarounds you added to dialogs, drawers and select / combobox / autocomplete positioners.
- Keep your app's own layers below `z-50`. A layer at `z-50` or above now covers open dialogs and drawers. See [Stacking](README.md#stacking).

**Why:** the floating parts didn't agree on stacking: a dialog opened under a sticky header unless the app fixed it, and the docs didn't say so.

## Feedback

### Toasts stack by themselves: drop your own animation classes (check manually, #132)

Apps that styled Base UI's toast usually animated it themselves. `BaseToast.Root` now positions, stacks and animates toasts with its own `transform`, `transition` and `data-*-style` classes. Kept as they are, yours win over the kit's and break the stacking and the swipe animations:

```diff
  <BaseToast.Root
    toast={toast}
-   className="rounded-md border bg-white p-4 shadow-lg transition duration-200 data-starting-style:translate-y-2 data-starting-style:opacity-0 data-ending-style:translate-y-2 data-ending-style:opacity-0"
+   className="rounded-md border bg-white p-4 shadow-lg"
  >
```

- Remove your own `transform` / `translate-*` / `scale-*`, `transition-*` / `duration-*`, `opacity-*`, `data-starting-style:*` and `data-ending-style:*` classes from the toast root. Keep only the look: border, background, shadow, radius, padding. See [`BaseToast`'s default classes](docs/feedback/BaseToast.md).
- The viewport is fixed to the bottom right corner (`fixed right-4 bottom-4 w-80`). Remove your own positioning, or move it with `className`.
- Toasts stack (the newest in front, older ones peeking behind it, spread out on hover) instead of forming a plain list.

**Why:** the kit now owns the toast's layout and motion, so every app gets the same stacking and swipe-to-dismiss.

## Form

### `BaseSwitch`: `onCheckedChange` gets the DOM event (mechanical, #55)

The second argument of `onCheckedChange` is now the DOM `Event`, not Base UI's event details. `eventDetails.cancel()` is gone: to refuse a change, control the switch with `checked`.

```diff
- onCheckedChange={(checked, details) => track(details.event)}
+ onCheckedChange={(checked, event) => track(event)}
```

**Why:** the event details were a Base UI type (#55).

### Fields are validated in the browser (check manually, #65)

`BaseFormField`'s constraints (`required`, `minLength`, `max`, … from the schema) used to block nothing: every submit reached the action. Now an invalid field blocks the submit and shows its browser error (`valueMissing`, `tooShort`, …) through `formatMessage`, so add those codes to your translations.

The `control` you pass is rendered as Base UI's field control, so it now gets `aria-invalid` and `data-invalid` when it has an error.

**Why:** the control was a plain `<input>` that Base UI's form didn't know about, and the form turns off the browser's own validation.

### `control` is a single `<input>`: other controls move to `children` (check manually, #139)

`BaseFormField`'s `control` used to take any component. Now it is rendered as `BaseField.Control`, a single `<input>`. A select, combobox, autocomplete, switch, radio group, slider or custom control still type-checks in `control`, because every JSX element has the same type, but it breaks at runtime. Move it to `children`:

```diff
- <BaseFormField name="status" label="Status" schema={ProductSchema.shape.status} control={<StatusSelect />} />
+ <BaseFormField name="status" label="Status" schema={ProductSchema.shape.status}>
+   {constraints => <StatusSelect required={constraints.required} />}
+ </BaseFormField>
```

A themed `<input>` stays in `control`. If you wrapped it in Base UI's `Field.Control`, drop the wrapper: `control` is rendered as the field control already.

```diff
- control={<Field.Control defaultValue={product.name} render={<Input />} />}
+ control={<Input defaultValue={product.name} />}
```

**Why:** `control` is rendered as Base UI's `Field.Control`, an `<input>`, so the form can validate it (#65). Other controls register with the field on their own.

### Fields in server components take `constraints`, not `schema` (check manually, #146)

`BaseFormField` and `BaseField.Root` are client components now, and they used to read the schema on the server. A Zod schema can't be passed from a server component to a client component, so a form rendered in a server component fails at runtime with "Only plain objects, and a few built-ins, can be passed to Client Components". It still type-checks. In a server component, read the constraints there and pass the plain object:

```diff
+ import { getFieldConstraints } from "@omer-x/tailwind-ui-kit/form";

- <BaseFormField name="name" label="Name" schema={ProductSchema.shape.name} control={<Input />} />
+ <BaseFormField name="name" label="Name" constraints={getFieldConstraints(ProductSchema.shape.name)} control={<Input />} />
```

In client components, `schema` keeps working.

**Why:** every kit component is a client component, and only plain data can cross into one.

### `BaseForm` takes a `@omer-x/next-form-actions` v2 action (mechanical, #10)

The action now returns the typed `FormActionState` of `@omer-x/next-form-actions` v2 instead of a flat `Record<string, string>`. Install it, and migrate your actions with [its own guide](https://github.com/omermecitoglu/next-form-actions/blob/main/MIGRATION.md).

```sh
npm install @omer-x/next-form-actions@^2.0.0-alpha.2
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
+ <BaseForm {...props} formatMessage={(code, params) => t(code as Parameters<typeof t>[0], params as Record<string, string>)} />
```

The cast is needed when your app types its next-intl messages (`AppConfig`): `t` then accepts only known keys, not a `string` code. See [BaseForm](docs/form/BaseForm.md) for a version that falls back to the code when no message exists.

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

### `onlyDirty` sends cleared fields as empty values (check manually, #17)

With `onlyDirty`, a field that changed to "no value" is now sent with an empty value (`name=""`) instead of being left out: a checkbox that was checked by default and is now unchecked, a multi-select with everything deselected, a cleared text field. `BaseSwitch` sends its `uncheckedValue` as before. Fields are also compared by name now, so:

- file inputs send the selected `File` objects (before: the browser's fake path string),
- multi-selects and checkbox groups send every selected value, and an array default (`tags: ["a", "b"]`) matches them in any order,
- radio groups are compared with their string default (before: always sent).

On the server, treat an empty value as "cleared", and a missing field as "unchanged":

```diff
- const active = formData.has("active");
+ const active = formData.has("active") ? formData.get("active") === "on" : undefined;
```

**Why:** the server couldn't tell an unchecked checkbox from an unchanged one, and files, multi-selects and checkbox groups were sent wrong.

### String format schemas make a field required (check manually, #119)

A field whose schema is a string format, such as `z.email()`, `z.url()` or `z.iso.datetime()`, is now `required` in the browser, like a `z.string().min(1)`. Before, only `.min()` above 0 made a field required, so an empty value reached the server and failed there. Now the browser stops the submission first. An optional field has to say so in its schema:

```diff
- website: z.url(),
+ website: z.url().optional(),
```

**Why:** the server already rejected an empty value for these schemas. The browser now applies the same rule before the request.

### Hand-made date-time pickers: use `BaseDateTimePicker` (mechanical, #59)

If your app built a date-time field from an `<input type="datetime-local">` plus a hidden input carrying the ISO value, replace it with `BaseDateTimePicker`. It shows local time and submits an ISO 8601 instant in UTC under the field's name:

```diff
- <BaseFormField name="startsAt" label="Starts at" schema={EventSchema.shape.startsAt} control={<input name={undefined} type="datetime-local" />} />
- <input type="hidden" name="startsAt" value={iso} />
+ <BaseFormField name="startsAt" label="Starts at" schema={EventSchema.shape.startsAt}>
+   {constraints => <BaseDateTimePicker defaultValue={event.startsAt} required={constraints.required} />}
+ </BaseFormField>
```

Remove any `render={<input name={undefined} />}` workaround: it relied on undocumented Base UI behavior. See [`BaseDateTimePicker`](docs/form/BaseDateTimePicker.md) for optional dates and server rendering.

**Why:** a field control always takes its field's name, so a visible `datetime-local` input submitted a second, local-time value next to the hidden ISO one.

## Deprecated

These still work, but new code should use the replacements:

- `cn` from `@omer-x/tailwind-ui-kit/utils`: install the [`cn`](https://www.npmjs.com/package/cn) package (`npm install cn`) and import it from there (`import { cn } from "cn"`). It's a drop-in replacement for `clsx` + `tailwind-merge`. Don't skip the install: the import may resolve through the kit's own copy, but that breaks with strict package managers (pnpm) and whenever the kit's dependency changes.
- `Tdx`: use `<TableCell overflow="truncate">` (#13). `Tdx` keeps truncating, and it now passes `<td>` props such as `colSpan` through.
