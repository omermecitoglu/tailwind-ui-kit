import { describe, expect, it } from "vitest";
import { TooltipProvider } from "../providers";
import {
  BasePopover,
  BasePreviewCard,
  BaseTooltip,
  createPopoverHandle,
  createPreviewCardHandle,
  createTooltipHandle,
} from ".";

describe("BaseTooltip", () => {
  it("must expose its root and parts", () => {
    expect(typeof BaseTooltip.Root).toBe("function");
    for (const part of [
      BaseTooltip.Trigger,
      BaseTooltip.Popup,
      BaseTooltip.Arrow,
      BaseTooltip.Viewport,
    ]) {
      expect(typeof part).toBe("function");
    }
    expect(BaseTooltip.Provider).toBe(TooltipProvider);
  });
});

describe("createTooltipHandle", () => {
  it("must not be open before a tooltip is mounted", () => {
    expect(createTooltipHandle().isOpen).toBe(false);
  });
});

describe("BasePopover", () => {
  it("must expose its root and parts", () => {
    expect(typeof BasePopover.Root).toBe("function");
    for (const part of [
      BasePopover.Trigger,
      BasePopover.Popup,
      BasePopover.Arrow,
      BasePopover.Viewport,
      BasePopover.Title,
      BasePopover.Description,
      BasePopover.Close,
    ]) {
      expect(typeof part).toBe("function");
    }
  });
});

describe("createPopoverHandle", () => {
  it("must not be open before a popover is mounted", () => {
    expect(createPopoverHandle().isOpen).toBe(false);
  });
});

describe("BasePreviewCard", () => {
  it("must expose its root and parts", () => {
    expect(typeof BasePreviewCard.Root).toBe("function");
    for (const part of [
      BasePreviewCard.Trigger,
      BasePreviewCard.Popup,
      BasePreviewCard.Arrow,
      BasePreviewCard.Viewport,
    ]) {
      expect(typeof part).toBe("function");
    }
  });
});

describe("createPreviewCardHandle", () => {
  it("must not be open before a preview card is mounted", () => {
    expect(createPreviewCardHandle().isOpen).toBe(false);
  });
});
