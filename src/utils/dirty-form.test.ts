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

  it("sends the selected files of a file input", () => {
    const form = createForm("<input name=\"photo\" type=\"file\"><input name=\"none\" type=\"file\">");
    const input = form.querySelector("input[name=photo]") as HTMLInputElement;
    const file = new File(["data"], "photo.jpg", { type: "image/jpeg" });
    const transfer = new DataTransfer();
    transfer.items.add(file);
    input.files = transfer.files;
    expect(entries(getDirtyFormData(form, {}))).toEqual([["photo", file]]);
  });

  it("sends every selected option of a multi-select", () => {
    const form = createForm(`
      <select name="tags" multiple>
        <option value="a" selected>A</option><option value="b">B</option><option value="c" selected>C</option>
      </select>
    `);
    expect(entries(getDirtyFormData(form, { tags: ["a"] }))).toEqual([["tags", "a"], ["tags", "c"]]);
  });

  it("compares a multi-select with an array default", () => {
    const form = createForm(`
      <select name="tags" multiple>
        <option value="a" selected>A</option><option value="b">B</option><option value="c" selected>C</option>
      </select>
    `);
    expect(entries(getDirtyFormData(form, { tags: ["c", "a"] }))).toEqual([]);
  });

  it("compares a checkbox group with an array default", () => {
    const html = `
      <input name="days" type="checkbox" value="mon" checked>
      <input name="days" type="checkbox" value="tue">
      <input name="days" type="checkbox" value="wed" checked>
    `;
    expect(entries(getDirtyFormData(createForm(html), { days: ["mon", "wed"] }))).toEqual([]);
    expect(entries(getDirtyFormData(createForm(html), { days: ["mon"] }))).toEqual([["days", "mon"], ["days", "wed"]]);
  });

  it("sends an empty value for a checkbox that was unchecked", () => {
    const form = createForm("<input name=\"active\" type=\"checkbox\" value=\"on\">");
    expect(entries(getDirtyFormData(form, { active: true }))).toEqual([["active", ""]]);
  });

  it("sends an empty value for a multi-select that was cleared", () => {
    const form = createForm("<select name=\"tags\" multiple><option value=\"a\">A</option></select>");
    expect(entries(getDirtyFormData(form, { tags: ["a"] }))).toEqual([["tags", ""]]);
  });

  it("sends an empty value for a text field that was cleared", () => {
    const form = createForm("<input name=\"name\" value=\"\">");
    expect(entries(getDirtyFormData(form, { name: "alice" }))).toEqual([["name", ""]]);
  });

  it("sends the unchecked value of a switch that was turned off", () => {
    // BaseSwitch renders a hidden input with its `uncheckedValue` while it is off
    const html = `
      <input name="active" type="hidden" value="false">
      <input name="active" type="checkbox" value="on">
    `;
    expect(entries(getDirtyFormData(createForm(html), { active: true }))).toEqual([["active", "false"]]);
    expect(entries(getDirtyFormData(createForm(html), { active: false }))).toEqual([]);
  });

  it("compares a radio group with its string default", () => {
    const html = `
      <input name="size" type="radio" value="s">
      <input name="size" type="radio" value="m" checked>
    `;
    expect(entries(getDirtyFormData(createForm(html), { size: "m" }))).toEqual([]);
    expect(entries(getDirtyFormData(createForm(html), { size: "s" }))).toEqual([["size", "m"]]);
  });

  it("ignores elements without a name", () => {
    const form = createForm("<input value=\"x\"><button>Save</button>");
    expect(entries(getDirtyFormData(form, {}))).toEqual([]);
  });
});
