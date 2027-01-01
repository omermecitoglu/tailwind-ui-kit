# Overview

`@omer-x/tailwind-ui-kit` is the shared UI foundation for every one of our projects that has a UI. It is built with React 19, Tailwind CSS v4 and [Base UI](https://base-ui.com).

The library is not in its final shape. Components are added when a project needs them, and the API may change. Known problems are tracked as GitHub issues, not in this file.

The consumer-facing guide is [`README.md`](../README.md) (principles, setup, theming and an index of components) plus one page per component in [`docs/<category>/<Name>.md`](../docs). Both ship with the npm package and are the only documents agents in consumer projects will see, so keep them in sync with every API change.

## Core principle: colorless bases

Components provide **structure and behavior only**: layout, sizing, spacing, focus rings, transitions, loading states and form wiring. They do **not** decide colors, borders or the visual theme. Each project gives them its own look by wrapping them (e.g. an app-level `Button` built on `BaseButton`), using `className` and `render` props.

Rules that follow from this:

- Never add colors, background colors, border colors or theme-specific styling to a component. The exceptions are neutral, theme-agnostic effects, such as the black backdrop overlay or `bg-current` ripples.
- Every visual part a consumer may need to style must be reachable, either through `className` or through a `render` prop.
- Style states with data attributes from Base UI (`data-disabled`, `data-checked`, `data-starting-style`, …) so consumers can target them with Tailwind variants.

## Core principle: the kit is the only UI layer

Apps use the kit's components only and never import `@base-ui/react` directly. Base UI is an implementation detail that we may replace someday, and that replacement must not touch the apps.

- Every Base UI component and utility an app needs gets a kit wrapper.
- Exception: Base UI's `DirectionProvider` and `CSPProvider` are imported by apps directly (decided in #54). They configure Base UI itself at the app root, so a kit wrapper would add nothing, and replacing Base UI would mean replacing that setup anyway.
- The public API names no Base UI types (decided in #55). `npm run build` checks it: `postbuild` fails when a `dist/**/*.d.ts` file mentions `@base-ui`.
  - Props are native element props (`ComponentProps<"button">`, …) plus the kit's own props. Base UI behavior props the kit offers are listed by name, not inherited through `ComponentProps<typeof SomeBaseUIPart>`.
  - `render` and `render*` props use the kit's `RenderProp<Tag, State>` type (`src/utils/render.ts`). `State` is a kit-owned type (`ButtonState`, `SwitchState`, `FieldState`) listing the fields we offer; Base UI's state must stay assignable to it.
  - Event handlers use React's event types, not `BaseUIEvent`. Callbacks that get Base UI's event details get the DOM event instead (e.g. `BaseSwitch`'s `onCheckedChange(checked, event)`).
  - `className` and `style` are plain strings / objects, not functions of state. Style states with data attributes.
  - Documented data attributes (`data-disabled`, `data-checked`, …) are part of the kit's contract and must survive a Base UI replacement.

## Core principle: a middle ground for each component

Base UI's part-per-element API is too verbose for everyday use. A simple dialog needs Root, Trigger, Portal, Backdrop, Popup, Title and Close. But an all-in-one component limits what Base UI can actually do. Neither extreme is the goal.

- Design each component's API on its own. Make the common case short (combine parts that always go together, e.g. a dialog popup that brings its portal and backdrop).
- Keep Base UI's real capabilities reachable (focus control, nesting, controlled state, custom containers, …) through props or optional parts.
- No component is just a copy of Base UI's anatomy, and none hides what Base UI can do. Every combined part stays styleable through `className` / `render*` props.

## Naming

| Prefix | Meaning | Examples |
|--------|---------|----------|
| `Base*` | Colorless component meant to be wrapped and themed by the consumer | `BaseButton`, `BaseInput`, `BaseForm` |
| `Just*` | A bare HTML element whose only addition is Base UI's `render` prop | `JustDiv`, `JustInput` |
| (none) | Layout or composition helpers | `Container`, `Pagination`, `TableCell` |

## Conventions

- **Base UI first.** Build on Base UI primitives (`@base-ui/react/*`) instead of writing behavior from scratch. For simple elements, use the kit's `useRender` + `mergeProps` (`src/utils/render.ts`, also exported to apps) so the component accepts a `render` prop. Inside the kit, Base UI is only imported in implementation code, never in exported types.
- **Render props** for customizable sub-parts are named `render<Part>` (`renderLabel`, `renderErrors`, `renderThumb`, `renderLink`, …). They are typed `RenderProp<Tag, State>`: an element or a function `(props, state) => element`.
- **Class merging** goes through `cn` from the `cn` package (`import { cn } from "cn"`), with the consumer's `className` passed last so it wins. `src/utils/cn.ts` is a deprecated wrapper kept only for backward compatibility. Don't use it internally.
- **Sizes** are `"lg" | "md" | "sm" | "xs"`, defaulting to `"md"`.
- **Icons** are never bundled. Every icon slot is an optional `ReactNode` prop (e.g. `spinner`) that consumers provide, usually in their themed wrapper. When one is missing, nothing is rendered, and the state stays visible through a data attribute (`data-pending`, `data-checked`, …). The kit has no icon library dependency.
- **No variants.** The kit doesn't define variant names (`primary`, `danger`, …). Apps define variants in their wrappers.
- **Popup handles.** Every popup-like component (Dialog, Alert Dialog, Drawer, Popover, Menu, …) offers the same handle API: `create<Name>Handle<Payload>()` returns a kit-owned handle with `open`, `openWithPayload`, `close` and `isOpen`. Its root and detached triggers take `handle`, triggers take `payload`, and the root's children can be a function of `{ payload }`. Popups anchored to a trigger (Menu) have no `openWithPayload` and `open(triggerId)` needs a trigger id: Base UI can't place them without one. Their handle types carry `Payload` through a type-only symbol key.
- **Client components.** Every exported component is a client component and its file starts with `"use client"`. `src/components/client-directive.test.ts` fails for any `.tsx` file under `src/components` (stories aside) without it, internal `Just*` elements included.
- **One component per file**, exported as the default export, named after the file.
- **Compound components are namespaces** (#104). A component made of parts has its root in `<Name>Root.tsx`, each part in its own file, and a `<Name>.ts` that only re-exports them: `export { default as Root } from "./BaseMenuRoot"`, `export { default as Popup } from "./BaseMenuPopup"`, …. The category's `index.ts` exports it with `export * as BaseMenu from "./BaseMenu"`, and apps write `<BaseMenu.Root>`, `<BaseMenu.Popup>`. Never attach parts with `Object.assign`: bundlers can't drop parts attached to a function, so using one part would ship all of them. (`BaseScrollArea` is the exception: it renders every part itself, so attaching them costs nothing.)
- **Breaking changes update `MIGRATION.md` in the same PR**, with a before/after section and a short reason. The guide ships with the package (see #60).

## Structure

```
src/
  components/<category>/   one folder per subpath export
    Component.tsx
    Component.stories.tsx  Storybook stories
    <Name>.ts              namespace of a compound component (re-exports only)
    index.ts               named re-exports for the category
  components/elements/     Just* primitives
  hooks/                   e.g. useRipples
  utils/                   render helpers (RenderProp, useRender, mergeProps), cn (deprecated), dirty-form helpers
```

Categories map 1:1 to `package.json` `exports`. There is no root entry. Consumers import from subpaths, e.g. `@omer-x/tailwind-ui-kit/button`.

Components are grouped by purpose. Put a new component in its category, and create the category (folder + `exports` entry) if it doesn't exist yet:

| Entry point | Contents |
|-------------|----------|
| `button` | Buttons and toggles (BaseButton, Toggle, Toggle Group) |
| `form` | Form, fields and every input control (Input, Switch, Checkbox, Radio Group, Select, Combobox, Autocomplete, Number Field, OTP Field, Slider, Fieldset) |
| `dialog` | Modal surfaces (Dialog, Alert Dialog, Drawer) |
| `overlay` | Anchored popups (Popover, Tooltip, Preview Card) |
| `menu` | Menu, Context Menu, Menubar |
| `navigation` | Navigation Menu, Tabs |
| `disclosure` | Accordion, Collapsible |
| `display` | Avatar, Meter, Progress |
| `feedback` | Toast |
| `layout` | Container, Separator, Scroll Area, Toolbar |
| `page` | Pagination |
| `table` | Table helpers (Tdx) |
| `elements` | Just* primitives (JustAnchor, JustButton, JustDiv, JustInput, JustSpan) |
| `hooks` | Reusable hooks that are not tied to a component (useRipples). Exported from `src/hooks/index.ts`, outside `src/components` |
| `providers` | App-wide providers (drawer, toast, tooltip) |
| `utils` | Composition helpers and kit-owned types |

Only `layout`, `button`, `dialog`, `menu`, `overlay`, `providers`, `navigation`, `disclosure`, `display`, `feedback`, `form`, `table`, `page`, `elements`, `hooks` and `utils` exist so far.

## Adding a component

1. Create `src/components/<category>/<Name>.tsx` following the rules above.
2. Re-export it from that category's `index.ts` (a compound component: add it to its `<Name>.ts` namespace instead).
3. For a new category, add a matching entry to `exports` in `package.json` (`types` + `import`, pointing to `dist/components/<category>/index.*`).
4. Add stories in `<Name>.stories.tsx`. Stories show a **dressed** version of the component (a neutral, Bootstrap-like look applied through `className`/`render`) to show how consumers theme it.
5. **Test it.** Every new component or behavior change comes with a `play` test in its story (decided in #20). Write the test for a bug fix first and see it fail.
6. Document it in `docs/<category>/<Name>.md` and add a line for it to the component index in `README.md`.

## Form system

`BaseForm` wraps Base UI's `Form` and React's `useActionState`. It is designed for server actions, but works with any async action.

- **The result shape is owned by [`@omer-x/next-form-actions`](https://github.com/omermecitoglu/next-form-actions)** (a peer dependency, v2). `BaseForm<Data>` takes a `FormAction<Data>` and uses its `FormActionState<Data>` types. Don't design result types separately here. Changes to the shape start in that repo.
- `BaseForm` submits through `onSubmit` + `startTransition`, not `<form action>`, so React never resets the form (#4). Because of that, `useFormStatus` doesn't see the pending state: submit buttons read `pending` from `FormContext` instead.
- `fieldErrors[name]` go to the mounted `BaseField` (or `BaseFormField`) with that `name` (several per field). Fields register themselves through `FormContext` (`BaseFieldRoot`). Errors with no mounted field, plus `message`, are form-level messages.
- `BaseForm` renders no form-level messages. Consumers read them with `useFormMessages()` (`messages`, `submissionId`).
- `useFormSubmission<Data>()` (#128) exposes `pending`, the latest `result` and `submissionId` from `FormContext`. Named so it never clashes with react-dom's `useFormStatus`. `Data` is a cast: context can't carry the form's generic.
- **All texts go through one `formatMessage(code, params)` prop** on `BaseForm` (decided in #10): server error codes, browser validity states (`valueMissing`, `tooShort` + `{ minimum }`, …) and form message texts. It is a function, so apps set it in their themed client wrapper, not from server components. There are no lookup maps.
- `onResult` is called from the action wrapper when the action returns: once per submission, never on mount.
- `resetOnSuccess` remounts the children (a `key` that changes on success).
- `onlyDirty` submits only fields that differ from `defaultValues` (`src/utils/dirty-form.ts`).
- `BaseFormField` takes a Zod schema and derives native HTML constraints from it (`@omer-x/zod-to-form-constraints`). The documented pattern (decided in #9) is one Zod object schema per form as the single source of truth: the server action validates all of it, and fields get `Schema.shape.<field>`. Client constraints are only the HTML-mappable subset, so the server always revalidates. `zod` is a peer dependency (`^4`, the range `zod-to-form-constraints` and `next-form-actions` require) because the public `.d.ts` files import its types (#9).
- `BaseButton` with `type="submit"` is pending while its form submits. It reads both `useFormStatus` (native form actions) and `FormContext` (`BaseForm`).
- **`BaseField` is the composable field; `BaseFormField` is the all-in-one shortcut built on it** (decided in #53). `BaseField`'s root reads the constraints once and puts `{ name, constraints }` in `FieldContext`, so `Control`, `Errors` and `useFieldConstraints` read them without props. Fields always take a Zod schema; there is no schema-less field (#53). A server component passes the schema's `constraints` instead, read with `getFieldConstraints(schema)`, because a Zod schema can't be serialized to a client component (#146). Error params (`minimum`, `maximum`) come from the constraints too. Field types (`FieldState`, `FieldConstraints`, `FieldValidityState`) live in `fieldTypes.ts`.
- `BaseField.Control` renders Base UI's `Field.Control`, so Base UI's `Form` validates it on submit. A plain element would be invisible to it, and the form sets `noValidate` (#65). The field's state data attributes reach a `BaseInput` only through `Control`'s `render`.
- Controls that aren't a single `<input>` (Autocomplete, Combobox, Select, Slider, …) go directly inside `BaseField` (reading constraints with `useFieldConstraints`), or in `BaseFormField`'s `children` instead of `control`: a function of the constraints, or a plain element in a server component, where a function can't be passed (#140). Base UI's own control registers with the surrounding `Field` (name, label, validation, server errors). It gets the schema's constraints, but only `required` is checked: Base UI validates these controls through a hidden input (#23).
- `BaseSlider` gets its `min` / `max` from the schema through `Number(constraints.min)`: `FieldConstraints` types them as input attributes (`number | string`), and the slider takes numbers. Each thumb's `<input type="range">` submits under the field's name, so a range sends one value per thumb.
- Select scroll arrows default to no content: the kit passes `null` children so Base UI's `▲`/`▼` glyphs never show (icons are never bundled).
- Input-like controls share `BaseInput`'s sizes through `src/components/form/inputSizes.ts`.
- `BaseNumberField` is a control with its own `<input>`, so it goes in `BaseFormField`'s `children` (the native field label still points at its input). Its stepper buttons are squares as tall as the input (`numberFieldButtonClassName(size)` in `numberFieldStyles.ts`). A hidden `<input type="number">` submits the value and carries `min` / `max` / `step` / `required` for validation.
- `BaseOTPField` goes in `BaseFormField`'s `children` like `BaseNumberField`. Base UI names only the first slot through the label and ignores `aria-label` on it, so the kit names the other slots with `getSlotLabel` (English default).
- `BaseForm` remounts its children when the content of `defaultValues` changes (`useRefreshedDefaults`, #186), because Base UI's inputs keep the default they were mounted with. It never does while the user has unsaved edits, and `onlyDirty` compares with the defaults the fields were mounted with, not the newest prop.
- `BaseDateTimePicker` shows local time and submits an ISO instant through `SubmittedValueControl` (internal, #59): a hidden input with the name and the submitted value, plus a `Field.Control` whose `render` function drops the name Base UI forces on it (`Field.Control` always takes `Field.Root`'s name). With `clientOnlyDisplay`, a plain input stands in for the control until hydration: Base UI captures the field's initial value from the first control that registers, so an empty control filled in after hydration would read as dirty. Make it public when a second component (money in cents, date-only, tags) needs it.
- Items of a group control (`BaseRadio`) render their `<label>` as Base UI's `Field.Item`. It gives each item its own label context, so inside `BaseFormField` the field label names the group and every item keeps its own name. `Field.Item` throws outside a `Field.Root`, so `BaseRadioGroup` adds a `contents` one unless `InsideFieldContext` (set by `BaseFieldRoot`) says a field already wraps it. Other group controls wrap their items in `BaseField.Item` by hand.

## Tooling

| Task | Command |
|------|---------|
| Storybook (dev, port 3000) | `npm run dev` |
| Build (`tsdown`, unbundled ESM + `.d.ts` into `dist/`) | `npm run build` |
| Tests (Vitest + coverage): unit tests (`*.test.ts`) and every story with its `play` function, all in headless Chromium | `npm test` |
| Lint (`@omer-x/eslint-config`) | `npm run lint` |
| Type-check (`tsc`, no output). The build and tests don't check types | `npm run typecheck` |

- **Disclosure panels share one transition.** `src/components/disclosure/panelTransition.ts` animates the height through `--disclosure-panel-height`. Each panel maps Base UI's own variable onto it (`[--disclosure-panel-height:var(--accordion-panel-height)]`). Collapsible maps `--collapsible-panel-height` the same way.
- **Buttons share their sizes.** `BaseButton` and `BaseToggle` take their layout, sizes, focus ring and cursor from `buttonClassName(size, iconOnly, className)` in `src/components/button/buttonStyles.ts`, and both ripple through `useRipples`. Their heights match `inputSizes.ts` at every size, so buttons and inputs line up in a row (#190).
- **Bars share their styles.** Meter and Progress use `src/components/display/barStyles.ts` for the track (`barTrackClassName(size)`) and the indicator (`barIndicatorClassName`), so both look and size the same. Base UI gives Progress's indicator no width while indeterminate (`value={null}`), so `BaseProgressIndicator` fills the track and pulses (`data-indeterminate:w-full animate-pulse`): a sliding animation would need custom `@keyframes`.
- **Menus share their parts.** Base UI's Context Menu reuses Menu's parts (only Root and Trigger differ), so `src/components/menu/BaseMenu*.tsx` (Popup, items, groups, submenu, …) are built on `@base-ui/react/menu` and re-exported by the `BaseContextMenu` namespace. `BaseMenu` re-exports the same parts, not new ones. `BaseMenubar` is a plain component with no parts: Base UI's Menu detects the menubar by context, so apps put `BaseMenu.Root` inside it. Item layout lives in `menuItemStyles.ts`.
- **Combobox reuses Autocomplete's parts.** Base UI's Autocomplete re-exports Combobox's Input, Icon, Popup, Status, Empty, Group, GroupLabel, Collection and Row, so the `BaseCombobox` namespace re-exports the `BaseAutocomplete*` files for those (like Context Menu reuses Menu's parts). Its own files cover the parts that differ (Label, InputGroup, Trigger, Clear, Value, Chips, Chip, ChipRemove, List, Item, ItemIndicator, Separator).
- **Combobox's `onCreate` is the kit's own.** When it's set, `BaseCombobox` appends a marked "create" option (`comboboxCreate.ts`) to `items` (or a group of its own, for grouped items) while the trimmed input matches no item's label, case-insensitively. It holds the value itself so Base UI never selects that option, wraps `itemToString*`, `isItemEqualToValue` and `filter` so they never see it, and `BaseCombobox.List` renders `createItem` in its place.
- **Tooltip's provider lives in `providers`.** `TooltipProvider` (`src/components/providers/`) is exported from the `providers` entry point and also re-exported as `BaseTooltip.Provider`, so a tooltip needs one import. `BaseTooltip.Popup` brings the portal and positioner like the menu popups, and its transition is turned off while `data-instant`.
- **Overlays share their popup transition.** Tooltip, Popover and Preview Card take their scale-and-fade classes from `popupTransitionClassNames` in `src/components/overlay/popupStyles.ts`, turned off while `data-instant`. `BasePopover.Popup` and `BasePreviewCard.Popup` bring the portal, positioner and an optional backdrop like the menu popups. Popover's `Title`, `Description` and `Close` are unstyled. `BasePreviewCard.Trigger` renders an `<a>`, so router links go through `render`.
- **Tabs keep Base UI's anatomy.** `BaseTabs` adds only layout: the list is `relative isolate`, so `BaseTabs.Indicator` defaults to covering the active tab behind the tabs through the `--active-tab-*` variables (an underline is a class override). `onValueChange` passes no event for Base UI's automatic picks (reason other than `"none"`).
- **Navigation Menu folds its overlay parts into `Popup`.** `BaseNavigationMenu.Popup` brings the portal, positioner and an optional backdrop like the menu popups; `Viewport` and `Arrow` stay separate parts placed inside it. `Icon` passes `null` children by default so Base UI's `▼` glyph never shows.
- **Menu folds `FilterProvider` into its roots.** `BaseMenu` and `BaseMenu.Submenu` take `filterable` plus the filter props (`query`, not Base UI's `value`, to avoid a clash with radio values) and wrap themselves in `Menu.FilterProvider` (`splitFilterProps` in `src/components/menu/menuTypes.ts`).
- **Toasts: provider in `providers`, parts in `feedback`.** `ToastProvider` wraps Base UI's `Toast.Provider` and is also re-exported as `BaseToast.Provider`, like `TooltipProvider`. `useToast` and `createToastManager` return Base UI's manager cast to the kit's `ToastManager` type (same shape, no wrapper), and toast objects pass through the same way. `BaseToast.Viewport` brings the portal and maps the toasts to its function children. `BaseToast.Root` stacks toasts with the classes in `toastStyles.ts`, or wraps itself in `Toast.Positioner` when the toast has `positionerProps.anchor`.
- **Drawer reuses Dialog's parts.** Base UI's Drawer Title, Description, Close and Trigger are Dialog's, so the `BaseDrawer` namespace re-exports `BaseDialogTitle` / `Description` / `Close` (like Alert Dialog), and its backdrop shares `backdropClassNames` (`dialogStyles.ts`). `BaseDrawer.Root` puts its `swipeDirection` in `DrawerSwipeDirectionContext` so `Popup` and `SwipeArea` pick their edge classes in JS (not `data-[swipe-direction=…]:` variants, which `className` couldn't override). `Popup` brings Portal, Backdrop, Viewport and (with `virtualKeyboard`) `VirtualKeyboardProvider`. Its transforms are `[transform:…]` arbitrary properties, not `translate-*` utilities: Base UI sets `transform` inline while swiping, and a separate `translate` would add up with it. `DrawerProvider` lives in `providers` and is re-exported as `BaseDrawer.Provider`.
- **Scroll Area sizes its parts with flexbox.** `BaseScrollArea.Root` is `flex flex-col` and the viewport `min-h-0 flex-auto`, so the root works with a `max-h-*` as well as an `h-*` (a `h-full` viewport needs a definite root height). The scrollbar is `flex-col` when vertical and `flex-row` when horizontal, so the thumb stretches across it with no orientation classes of its own; Base UI sets the thumb's length and the scrollbar's position inline. Thickness classes are picked in JS from `orientation`, like `BaseSeparator`, so `className` can override them.
- **Toolbar parts read the orientation from a kit context.** `BaseToolbar` puts its `orientation` in `ToolbarOrientationContext`, so `Group` and `Separator` pick their layout classes in JS (a separator defaults to the opposite orientation). `BaseToolbar.Button` renders `BaseButton` through `Toolbar.Button`'s `render`, with `focusableWhenDisabled` defaulting to `true`. `BaseSeparator` and `BaseToolbar.Separator` share `separatorClassName` (`separatorStyles.ts`), and `BaseToolbar.Input` uses `BaseInput`'s size classes.
- The kit ships no CSS files. Animations use Tailwind utilities (e.g. the ripple uses `starting:` + a transition), never CSS modules or custom `@keyframes`, so apps only need the `@source` line from the README (#6).
- The build is unbundled (`unbundle: true`). Each source file becomes its own output file, so file-level directives like `"use client"` are preserved.
- **Every export is tree-shakable, and the build checks it** (#104). `package.json` has `"sideEffects": false` (nothing in `dist` runs code on import; list CSS there if the kit ever ships some). Rolldown would turn `export * as` into a runtime object with a getter per part, which bundlers can't shake, so the `keep-re-export-modules` plugin in `tsdown.config.ts` emits files that only re-export (barrels, namespaces) as written. `postbuild` runs `scripts/check-tree-shaking.ts`: for every export of every entry point, and every part of every namespace, it bundles a one-line use with Rolldown and esbuild and fails if the bundle holds a kit file the export doesn't import.
- Storybook's `.storybook/preview.css` defines the `dark` variant as `[data-theme=dark]`. Consumer apps define their own.
- Releases are automated with semantic-release from Conventional Commits. Only pushes to `alpha` trigger a release (`release.yml`), which publishes a prerelease. `merge.yml` merges `alpha` into `main` every night, but `main` does not publish.
- Tests use Vitest browser mode (Playwright, Chromium), and stories run through `@storybook/addon-vitest`. jsdom isn't used: form validation and layout need a real browser. The first local run needs `npx playwright install chromium`.
- In `play` functions, `userEvent` sets values from script, so the browser never flags `tooShort` / `tooLong` (it only does for real user edits). Test those constraints by hand.
- `test.yml` runs lint, the type-check, tests and both builds on every pull request to `alpha` and `main`. `release.yml` runs them again before publishing.
