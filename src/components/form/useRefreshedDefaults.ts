import { type RefObject, useLayoutEffect, useRef, useState } from "react";
import { type FormSnapshot, getFormSnapshot, hasUnsavedEdits, showsDefaults } from "../../utils/dirty-form";

type DefaultValues = Record<string, unknown>;

/** What the fields were mounted with. */
type MountedForm = {
  resetCount: number,
  refreshCount: number,
  defaultValues: DefaultValues,
  /** The values that count as saved: those at mount, or those of the last successful submission. */
  saved: FormSnapshot,
};

// Server components send a new object on every render, so values are compared by content
function serialize(value: unknown) {
  return JSON.stringify(value, (_, item: unknown) => (typeof item === "bigint" ? `${item}n` : item));
}

/**
 * Fields keep the default value they were mounted with. When the form gets other `defaultValues`, e.g. because
 * React `<Activity>` shows it again after a save, its children have to be remounted to show them (#186).
 * `refreshCount` changes when that should happen: never while the user has unsaved edits.
 */
export default function useRefreshedDefaults(
  formRef: RefObject<HTMLFormElement | null>,
  defaultValues: DefaultValues,
  resetCount: number,
  submissionId: number,
) {
  const [refreshCount, setRefreshCount] = useState(0);
  const mountedRef = useRef<MountedForm>(null);
  const serializedDefaults = serialize(defaultValues);

  // `<Activity>` runs this again when it shows the form, so what was mounted is kept in a ref
  useLayoutEffect(() => {
    const form = formRef.current;
    if (!form) return;
    const mounted = mountedRef.current;
    if (!mounted || mounted.resetCount !== resetCount || mounted.refreshCount !== refreshCount) {
      mountedRef.current = { resetCount, refreshCount, defaultValues, saved: getFormSnapshot(form) };
      return;
    }
    const changed = Array.from(new Set([...Object.keys(mounted.defaultValues), ...Object.keys(defaultValues)]))
      .filter(name => serialize(mounted.defaultValues[name]) !== serialize(defaultValues[name]));
    if (!changed.length || hasUnsavedEdits(form, mounted.saved, defaultValues)) return;
    // After a save the fields usually show the new values already. Remounting them would only lose the focus.
    if (showsDefaults(form, changed, defaultValues)) {
      mountedRef.current = { ...mounted, defaultValues, saved: getFormSnapshot(form) };
      return;
    }
    setRefreshCount(count => count + 1);
    // `submissionId`: the new values can arrive just before the result that marks the edits as saved
  }, [serializedDefaults, resetCount, refreshCount, submissionId]);

  return {
    refreshCount,
    /** The default values the fields were mounted with, which may be older than the `defaultValues` prop. */
    getMountedDefaults: () => mountedRef.current?.defaultValues ?? defaultValues,
    markSaved: (saved: FormSnapshot) => {
      if (mountedRef.current) mountedRef.current.saved = saved;
    },
  };
}
