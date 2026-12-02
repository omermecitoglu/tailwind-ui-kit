import { describe, expect, it } from "vitest";
import { BaseScrollArea, BaseToolbar } from ".";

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

describe("BaseToolbar", () => {
  it("must be a function with its parts", () => {
    expect(typeof BaseToolbar).toBe("function");
    for (const part of [
      BaseToolbar.Button,
      BaseToolbar.Link,
      BaseToolbar.Input,
      BaseToolbar.Group,
      BaseToolbar.Separator,
    ]) {
      expect(typeof part).toBe("function");
    }
  });
});
