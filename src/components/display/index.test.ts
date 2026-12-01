import { describe, expect, it } from "vitest";
import { BaseAvatar, BaseMeter } from ".";

describe("BaseAvatar", () => {
  it("must be a function with its parts", () => {
    expect(typeof BaseAvatar).toBe("function");
    for (const part of [BaseAvatar.Image, BaseAvatar.Fallback]) {
      expect(typeof part).toBe("function");
    }
  });
});

describe("BaseMeter", () => {
  it("must be a function with its parts", () => {
    expect(typeof BaseMeter).toBe("function");
    for (const part of [BaseMeter.Label, BaseMeter.Track, BaseMeter.Indicator, BaseMeter.Value]) {
      expect(typeof part).toBe("function");
    }
  });
});
