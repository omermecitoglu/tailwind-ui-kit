import { describe, expect, it } from "vitest";
import { BaseScrollArea } from ".";

describe("BaseScrollArea", () => {
  it("must be a function with its parts", () => {
    expect(typeof BaseScrollArea).toBe("function");
    for (const part of [
      BaseScrollArea.Root,
      BaseScrollArea.Viewport,
      BaseScrollArea.Content,
      BaseScrollArea.Scrollbar,
      BaseScrollArea.Thumb,
      BaseScrollArea.Corner,
    ]) {
      expect(typeof part).toBe("function");
    }
  });
});
