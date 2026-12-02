import { describe, expect, it } from "vitest";
import { BaseAccordion, BaseCollapsible } from ".";

describe("BaseAccordion", () => {
  it("must expose its root and parts", () => {
    expect(typeof BaseAccordion.Root).toBe("function");
    for (const part of [BaseAccordion.Item, BaseAccordion.Trigger, BaseAccordion.Panel]) {
      expect(typeof part).toBe("function");
    }
  });
});

describe("BaseCollapsible", () => {
  it("must expose its root and parts", () => {
    expect(typeof BaseCollapsible.Root).toBe("function");
    for (const part of [BaseCollapsible.Trigger, BaseCollapsible.Panel]) {
      expect(typeof part).toBe("function");
    }
  });
});
