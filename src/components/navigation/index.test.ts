import { describe, expect, it } from "vitest";
import { BaseTabs } from ".";

describe("BaseTabs", () => {
  it("must be a function with its parts", () => {
    expect(typeof BaseTabs).toBe("function");
    for (const part of [BaseTabs.List, BaseTabs.Tab, BaseTabs.Indicator, BaseTabs.Panel]) {
      expect(typeof part).toBe("function");
    }
  });
});
