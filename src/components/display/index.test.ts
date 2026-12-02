import { describe, expect, it } from "vitest";
import { BaseAvatar, BaseMeter, BaseProgress } from ".";

describe("BaseAvatar", () => {
  it("must expose its root and parts", () => {
    expect(typeof BaseAvatar.Root).toBe("function");
    for (const part of [BaseAvatar.Image, BaseAvatar.Fallback]) {
      expect(typeof part).toBe("function");
    }
  });
});

describe("BaseMeter", () => {
  it("must expose its root and parts", () => {
    expect(typeof BaseMeter.Root).toBe("function");
    for (const part of [BaseMeter.Label, BaseMeter.Track, BaseMeter.Indicator, BaseMeter.Value]) {
      expect(typeof part).toBe("function");
    }
  });
});

describe("BaseProgress", () => {
  it("must expose its root and parts", () => {
    expect(typeof BaseProgress.Root).toBe("function");
    for (const part of [BaseProgress.Label, BaseProgress.Track, BaseProgress.Indicator, BaseProgress.Value]) {
      expect(typeof part).toBe("function");
    }
  });
});
