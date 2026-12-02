import { describe, expect, it } from "vitest";
import { BaseContextMenu, BaseMenu, BaseMenubar, createMenuHandle } from ".";

describe("BaseContextMenu", () => {
  it("must expose its root and parts", () => {
    expect(typeof BaseContextMenu.Root).toBe("function");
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

describe("BaseMenu", () => {
  it("must expose its root and parts", () => {
    expect(typeof BaseMenu.Root).toBe("function");
    for (const part of [
      BaseMenu.Trigger,
      BaseMenu.Popup,
      BaseMenu.Arrow,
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

describe("BaseMenubar", () => {
  it("must be a function", () => {
    expect(typeof BaseMenubar).toBe("function");
  });
});

describe("createMenuHandle", () => {
  it("must not be open before a menu is mounted", () => {
    expect(createMenuHandle().isOpen).toBe(false);
  });
});
