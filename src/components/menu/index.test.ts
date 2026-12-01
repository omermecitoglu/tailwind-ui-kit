import { describe, expect, it } from "vitest";
import { BaseMenu, createMenuHandle } from ".";

describe("BaseMenu", () => {
  it("must be a function with its parts", () => {
    expect(typeof BaseMenu).toBe("function");
    for (const part of [
      BaseMenu.Trigger,
      BaseMenu.Popup,
      BaseMenu.Viewport,
      BaseMenu.Item,
      BaseMenu.LinkItem,
      BaseMenu.CheckboxItem,
      BaseMenu.RadioGroup,
      BaseMenu.RadioItem,
      BaseMenu.Group,
      BaseMenu.GroupLabel,
      BaseMenu.Separator,
      BaseMenu.Submenu,
      BaseMenu.SubmenuTrigger,
      BaseMenu.Input,
      BaseMenu.Clear,
      BaseMenu.Empty,
      BaseMenu.List,
    ]) {
      expect(typeof part).toBe("function");
    }
  });
});

describe("createMenuHandle", () => {
  it("must not be open before a menu is mounted", () => {
    expect(createMenuHandle().isOpen).toBe(false);
  });
});
