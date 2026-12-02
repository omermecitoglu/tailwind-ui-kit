import { describe, expect, it } from "vitest";
import { isoToLocal, localToIso } from "./dateTimeLocal";

describe("isoToLocal", () => {
  it("shows the instant in the browser's time zone", () => {
    const date = new Date("2026-11-30T11:00:00.000Z");
    const expected = new Date(date.getTime() - (date.getTimezoneOffset() * 60_000)).toISOString().slice(0, 16);
    expect(isoToLocal("2026-11-30T11:00:00.000Z")).toBe(expected);
  });

  it("keeps seconds only when they aren't zero", () => {
    expect(isoToLocal("2026-11-30T11:00:00Z")).toMatch(/T\d\d:\d\d$/);
    expect(isoToLocal("2026-11-30T11:00:30Z")).toMatch(/T\d\d:\d\d:30$/);
  });

  it("returns an empty string for null and invalid values", () => {
    expect(isoToLocal(null)).toBe("");
    expect(isoToLocal("")).toBe("");
    expect(isoToLocal("tomorrow")).toBe("");
  });
});

describe("localToIso", () => {
  it("reads the value as local time and returns UTC", () => {
    expect(localToIso("2026-11-30T14:00")).toBe(new Date(2026, 10, 30, 14, 0).toISOString());
  });

  it("round-trips with isoToLocal", () => {
    expect(isoToLocal(localToIso("2026-07-01T08:15"))).toBe("2026-07-01T08:15");
  });

  it("returns null for empty and invalid values", () => {
    expect(localToIso("")).toBeNull();
    expect(localToIso("not a date")).toBeNull();
  });
});
