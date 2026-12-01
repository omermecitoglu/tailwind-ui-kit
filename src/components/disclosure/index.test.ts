import { describe, expect, it } from "vitest";
import { BaseAccordion, BaseCollapsible } from ".";

describe("BaseAccordion", () => {
  it("must be a function with its parts", () => {
    expect(typeof BaseAccordion).toBe("function");
    for (const part of [BaseAccordion.Item, BaseAccordion.Trigger, BaseAccordion.Panel]) {
      expect(typeof part).toBe("function");
    }
  });
});

describe("BaseCollapsible", () => {
  it("must be a function with its parts", () => {
    expect(typeof BaseCollapsible).toBe("function");
    for (const part of [BaseCollapsible.Trigger, BaseCollapsible.Panel]) {
      expect(typeof part).toBe("function");
    }
  });
});
