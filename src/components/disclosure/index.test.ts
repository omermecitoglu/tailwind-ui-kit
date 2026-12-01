import { describe, expect, it } from "vitest";
import { BaseAccordion } from ".";

describe("BaseAccordion", () => {
  it("must be a function with its parts", () => {
    expect(typeof BaseAccordion).toBe("function");
    for (const part of [BaseAccordion.Item, BaseAccordion.Trigger, BaseAccordion.Panel]) {
      expect(typeof part).toBe("function");
    }
  });
});
