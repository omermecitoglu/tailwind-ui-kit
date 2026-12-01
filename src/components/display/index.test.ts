import { describe, expect, it } from "vitest";
import { BaseAvatar } from ".";

describe("BaseAvatar", () => {
  it("must be a function with its parts", () => {
    expect(typeof BaseAvatar).toBe("function");
    for (const part of [BaseAvatar.Image, BaseAvatar.Fallback]) {
      expect(typeof part).toBe("function");
    }
  });
});
