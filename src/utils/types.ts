/**
 * `Omit` for union types: it omits the keys from each member of the union separately.
 * A plain `Omit` merges the members first, so props like `BaseButtonProps` lose the link
 * between `icon`, `children`, and `aria-label`.
 */
export type DistributiveOmit<T, K extends PropertyKey> = T extends unknown ? Omit<T, K> : never;
