import { describe, expect, it } from "vitest";
import { BaseNavigationMenu, BaseTabs } from ".";

describe("BaseTabs", () => {
  it("must be a function with its parts", () => {
    expect(typeof BaseTabs).toBe("function");
    for (const part of [BaseTabs.List, BaseTabs.Tab, BaseTabs.Indicator, BaseTabs.Panel]) {
      expect(typeof part).toBe("function");
    }
  });
});

describe("BaseNavigationMenu", () => {
  it("must be a function with its parts", () => {
    expect(typeof BaseNavigationMenu).toBe("function");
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
