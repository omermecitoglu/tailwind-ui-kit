import type { RefObject } from "react";

/** The side of the trigger the popup is placed on. */
export type MenuSide = "top" | "bottom" | "left" | "right" | "inline-end" | "inline-start";

/** How the popup is aligned along its side. */
export type MenuAlign = "start" | "center" | "end";

/** How the menu was opened or closed. Empty when it's unknown (e.g. opened from code). */
export type MenuInteractionType = "mouse" | "touch" | "pen" | "keyboard" | "";

/** Why the highlighted item changed: arrow keys, the pointer, or anything else (filtering, opening, …). */
export type MenuHighlightReason = "keyboard" | "pointer" | "none";

/** Imperative actions, through `actionsRef`. */
export type MenuActions = {
  /** Closes the menu. */
  close: () => void,
};

/** Props shared by `BaseMenu` and `BaseMenu.Submenu`. */
export type MenuRootSharedProps = {
  open?: boolean,
  defaultOpen?: boolean,
  /** Called after the open or close transition ends. */
  onOpenChangeComplete?: (open: boolean) => void,
  /** Wraps keyboard navigation from the last item to the first and back. @default true */
  loopFocus?: boolean,
  /**
   * Set to `false` to stop the pointer from highlighting items, so `:hover` and `data-highlighted` can differ.
   * @default true
   */
  highlightItemOnHover?: boolean,
  /** Whether the arrow keys move up/down (`vertical`) or left/right (`horizontal`). @default "vertical" */
  orientation?: "horizontal" | "vertical",
  disabled?: boolean,
  /** Called when an item is highlighted, or with `undefined` when none is. `label` is the item's `label` or text. */
  onItemHighlighted?: (
    item: HTMLElement | undefined,
    details: { reason: MenuHighlightReason, label: string | undefined },
  ) => void,
  /** Imperative actions, e.g. `actionsRef.current?.close()`. */
  actionsRef?: RefObject<MenuActions | null>,
  /**
   * Lets the user filter the items by typing in a `BaseMenu.Input`. Put the items in a `BaseMenu.List`.
   * The `filter`, `autoHighlight`, `locale` and `query` props only apply with it.
   */
  filterable?: boolean,
  /**
   * Decides whether an item matches. Gets the item's `label` (or its text) and the trimmed query.
   * Defaults to "contains", ignoring case, accents and punctuation. `null` shows every item (filter them yourself).
   */
  filter?: ((text: string, query: string) => boolean) | null,
  /**
   * Highlights the first match while the query isn't empty, or `"always"` (also when it is).
   * @default false
   */
  autoHighlight?: boolean | "always",
  /** The locale used by the default filter. Defaults to the user's locale. */
  locale?: Intl.LocalesArgument,
  /** The filter query, controlled. It's cleared (through `onQueryChange`) when the menu closes. */
  query?: string,
  /** The initial filter query, uncontrolled. */
  defaultQuery?: string,
  /** Called with the new query and the DOM event that changed it (none when it was changed from code). */
  onQueryChange?: (query: string, event: Event | undefined) => void,
};

/** Splits the filtering props off a root's other props, in Base UI's shape. Internal: not exported to apps. */
export function splitFilterProps<Props extends MenuRootSharedProps>({
  filterable,
  filter,
  autoHighlight,
  locale,
  query,
  defaultQuery,
  onQueryChange,
  ...rootProps
}: Props) {
  const filterProps = filterable
    ? {
      filter,
      autoHighlight,
      locale,
      value: query,
      defaultValue: defaultQuery,
      onValueChange: onQueryChange && ((value: string, details: { event: Event | undefined }) => (
        onQueryChange(value, details.event)
      )),
    }
    : null;
  return { filterProps, rootProps };
}
