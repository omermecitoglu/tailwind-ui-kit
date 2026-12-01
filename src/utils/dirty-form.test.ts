import { afterEach, describe, expect, it } from "vitest";
import { getDirtyFormData } from "./dirty-form";

const createForm = (html: string) => {
  const form = document.createElement("form");
  form.innerHTML = html;
  document.body.append(form);
  return form;
};

const entries = (formData: FormData) => [...formData.entries()];

describe("getDirtyFormData", () => {
  afterEach(() => {
    document.body.innerHTML = "";
  });

  it("leaves out fields that still have their default value", () => {
    const form = createForm(`
      <input name="name" value="alice">
      <select name="role"><option value="viewer" selected>Viewer</option><option value="editor">Editor</option></select>
      <input name="active" type="checkbox" value="on" checked>
    `);
    expect(entries(getDirtyFormData(form, { name: "alice", role: "viewer", active: true }))).toEqual([]);
  });

  it("includes fields whose value changed", () => {
    const form = createForm(`
      <input name="name" value="alice">
      <input name="email" value="a@example.com">
      <select name="role"><option value="viewer">Viewer</option><option value="editor" selected>Editor</option></select>
    `);
    const defaults = { name: "alice", email: "old@example.com", role: "viewer" };
    expect(entries(getDirtyFormData(form, defaults))).toEqual([
      ["email", "a@example.com"],
      ["role", "editor"],
    ]);
  });

  it("includes a checkbox that was checked", () => {
    const form = createForm("<input name=\"active\" type=\"checkbox\" value=\"on\" checked>");
    expect(entries(getDirtyFormData(form, { active: false }))).toEqual([["active", "on"]]);
  });

  it("treats a field without a default as dirty once it has a value", () => {
    const form = createForm("<input name=\"empty\" value=\"\"><input name=\"note\" value=\"hi\">");
    expect(entries(getDirtyFormData(form, {}))).toEqual([["note", "hi"]]);
  });

  it("compares numbers by their text", () => {
    const form = createForm(`
      <input name="age" type="number" value="30">
      <input name="count" type="number" value="5">
    `);
    expect(entries(getDirtyFormData(form, { age: 30, count: 4 }))).toEqual([["count", "5"]]);
  });

  it("ignores elements without a name", () => {
    const form = createForm("<input value=\"x\"><button>Save</button>");
    expect(entries(getDirtyFormData(form, {}))).toEqual([]);
  });
});
