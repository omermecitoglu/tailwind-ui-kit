import { describe, expect, it } from "vitest";
import { BaseContextMenu } from ".";

describe("BaseContextMenu", () => {
  it("must be a function with its parts", () => {
    expect(typeof BaseContextMenu).toBe("function");
    for (const part of [
      BaseContextMenu.Trigger,
      BaseContextMenu.Popup,
      BaseContextMenu.Arrow,
      BaseContextMenu.Item,
      BaseContextMenu.LinkItem,
      BaseContextMenu.Separator,
      BaseContextMenu.Group,
      BaseContextMenu.GroupLabel,
      BaseContextMenu.RadioGroup,
      BaseContextMenu.RadioItem,
      BaseContextMenu.CheckboxItem,
      BaseContextMenu.Submenu,
      BaseContextMenu.SubmenuTrigger,
    ]) {
      expect(typeof part).toBe("function");
    }
  });
});
