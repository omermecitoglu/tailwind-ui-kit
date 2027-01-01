// An empty text value and an empty file input are both "no value"
function hasValue(value: FormDataEntryValue) {
  return typeof value === "string" ? value !== "" : value.name !== "";
}

function normalizeDefault(defaultValue: unknown): string[] {
  if (defaultValue === undefined || defaultValue === null) return [];
  const values = Array.isArray(defaultValue) ? defaultValue : [defaultValue];
  return values
    .map(value => (typeof value === "object" && value !== null ? JSON.stringify(value) : String(value)))
    .filter(value => value !== "");
}

function isChecked(form: HTMLFormElement, name: string) {
  return Array.from(form.elements).some(e => (
    e instanceof HTMLInputElement && e.name === name && (e.type === "checkbox" || e.type === "radio") && e.checked
  ));
}

function isDirty(form: HTMLFormElement, name: string, defaultValue: unknown, values: FormDataEntryValue[]) {
  // A boolean default describes a single checkbox or switch: compare its checked state
  if (typeof defaultValue === "boolean") {
    return isChecked(form, name) !== defaultValue;
  }
  // Any selected file is a change
  if (values.some(value => typeof value !== "string")) return true;
  const current = (values as string[]).toSorted();
  const defaults = normalizeDefault(defaultValue).toSorted();
  return current.length !== defaults.length || current.some((value, index) => value !== defaults[index]);
}

/** The names of the form's fields, each once. */
function getFieldNames(form: HTMLFormElement) {
  const names = new Set<string>();
  for (const e of Array.from(form.elements)) {
    if (e instanceof HTMLInputElement || e instanceof HTMLTextAreaElement || e instanceof HTMLSelectElement) {
      if (e.name) names.add(e.name);
    }
  }
  return names;
}

/** The value of every field, as comparable text. */
export type FormSnapshot = Map<string, string>;

export function getFormSnapshot(form: HTMLFormElement): FormSnapshot {
  const formData = new FormData(form);
  return new Map(Array.from(getFieldNames(form), name => [
    name,
    JSON.stringify(formData.getAll(name).filter(hasValue).map(value => (
      typeof value === "string" ? value : [value.name, value.size, value.lastModified]
    ))),
  ]));
}

/** Whether a field was edited since the snapshot, to something else than its value in `defaultValues`. */
export function hasUnsavedEdits(form: HTMLFormElement, snapshot: FormSnapshot, defaultValues: Record<string, unknown>) {
  const formData = new FormData(form);
  return Array.from(getFormSnapshot(form)).some(([name, value]) => (
    value !== snapshot.get(name) && isDirty(form, name, defaultValues[name], formData.getAll(name).filter(hasValue))
  ));
}

/** Whether the form has a field for each of these names, and each already shows its value in `defaultValues`. */
export function showsDefaults(form: HTMLFormElement, names: string[], defaultValues: Record<string, unknown>) {
  const formData = new FormData(form);
  const fieldNames = getFieldNames(form);
  return names.every(name => (
    fieldNames.has(name) && !isDirty(form, name, defaultValues[name], formData.getAll(name).filter(hasValue))
  ));
}

/**
 * Builds the form data of the fields whose value differs from `defaultValues`.
 * Fields are compared by name, so multi-selects, checkbox groups and file inputs are handled as a whole.
 * A changed field with no value (an unchecked checkbox, a cleared multi-select) is sent as an empty value,
 * so the server can tell it apart from an unchanged field.
 */
export function getDirtyFormData(
  form: HTMLFormElement,
  defaultValues: Record<string, unknown>,
): FormData {
  const formData = new FormData(form);
  const dirty = new FormData();
  for (const name of getFieldNames(form)) {
    const values = formData.getAll(name).filter(hasValue);
    if (!isDirty(form, name, defaultValues[name], values)) continue;
    if (values.length === 0) {
      dirty.append(name, "");
    }
    for (const value of values) {
      dirty.append(name, value);
    }
  }
  return dirty;
}
