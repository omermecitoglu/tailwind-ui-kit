import { describe, expect, it } from "vitest";
import { BaseNavigationMenu, BaseTabs } from ".";

describe("BaseTabs", () => {
  it("must expose its root and parts", () => {
    expect(typeof BaseTabs.Root).toBe("function");
    for (const part of [BaseTabs.List, BaseTabs.Tab, BaseTabs.Indicator, BaseTabs.Panel]) {
      expect(typeof part).toBe("function");
    }
  });
});

describe("BaseNavigationMenu", () => {
  it("must expose its root and parts", () => {
    expect(typeof BaseNavigationMenu.Root).toBe("function");
    const {
      List,
      Item,
      Trigger,
      Icon,
      Content,
      Link,
      Popup,
      Arrow,
      Viewport,
    } = BaseNavigationMenu;
    for (const part of [List, Item, Trigger, Icon, Content, Link, Popup, Arrow, Viewport]) {
      expect(typeof part).toBe("function");
    }
  });
});
