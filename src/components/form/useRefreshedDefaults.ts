import { type RefObject, useLayoutEffect, useRef, useState } from "react";
import { type FormSnapshot, getFormSnapshot, hasUnsavedEdits, showsDefaults } from "../../utils/dirty-form";

type DefaultValues = Record<string, unknown>;

/** What the form's fields were mounted with. */
type MountedFields = {
  resetCount: number,
  refreshCount: number,
  defaultValues: DefaultValues,
};

// Server components send a new object on every render, so values are compared by content
function serialize(value: unknown) {
  return JSON.stringify(value, (_, item: unknown) => (typeof item === "bigint" ? `${item}n` : item));
}

/**
 * Fields keep the default value they were mounted with. When the form gets other `defaultValues`, e.g. because
 * React `<Activity>` shows it again after a save, its children have to be remounted to show them (#186).
 * `mountKey` changes when that should happen: never while the user has unsaved edits.
 */
export default function useRefreshedDefaults(
  formRef: RefObject<HTMLFormElement | null>,
  defaultValues: DefaultValues,
  resetCount: number,
  submissionId: number,
) {
  // Kept while rendering, not in an effect: a hidden `<Activity>` renders the fields but runs no effects,
  // and `defaultValues` can change before the form is shown for the first time.
  const [mounted, setMounted] = useState<MountedFields>({ resetCount, refreshCount: 0, defaultValues });
  // A reset remounts the fields in this same render, with the current values
  if (mounted.resetCount !== resetCount) setMounted({ ...mounted, resetCount, defaultValues });

  // The values that count as saved: those at mount, or those of the last successful submission
  const savedRef = useRef<{ mountKey: string, snapshot: FormSnapshot }>(null);
  const mountKey = `${mounted.resetCount}:${mounted.refreshCount}`;
  const serializedDefaults = serialize(defaultValues);

  // `<Activity>` runs this again each time it shows the form, so the snapshot is only taken once per mount
  useLayoutEffect(() => {
    const form = formRef.current;
    if (!form) return;
    if (savedRef.current?.mountKey !== mountKey) savedRef.current = { mountKey, snapshot: getFormSnapshot(form) };
    const changed = Array.from(new Set([...Object.keys(mounted.defaultValues), ...Object.keys(defaultValues)]))
      .filter(name => serialize(mounted.defaultValues[name]) !== serialize(defaultValues[name]));
    if (!changed.length || hasUnsavedEdits(form, savedRef.current.snapshot, defaultValues)) return;
    // After a save the fields usually show the new values already. Remounting them would only lose the focus.
    if (showsDefaults(form, changed, defaultValues)) {
      savedRef.current = { mountKey, snapshot: getFormSnapshot(form) };
      setMounted({ ...mounted, defaultValues });
      return;
    }
    setMounted({ ...mounted, refreshCount: mounted.refreshCount + 1, defaultValues });
    // `submissionId`: the new values can arrive just before the result that marks the edits as saved
  }, [serializedDefaults, mounted, submissionId]);

  return {
    /** Changes when the fields have to be remounted. */
    mountKey,
    /** The default values the fields were mounted with, which may be older than the `defaultValues` prop. */
    mountedDefaults: mounted.defaultValues,
    markSaved: (snapshot: FormSnapshot) => {
      if (savedRef.current) savedRef.current.snapshot = snapshot;
    },
  };
}
