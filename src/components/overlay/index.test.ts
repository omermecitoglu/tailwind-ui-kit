import { describe, expect, it } from "vitest";
import { TooltipProvider } from "../providers";
import { BaseTooltip, createTooltipHandle } from ".";

describe("BaseTooltip", () => {
  it("must be a function with its parts", () => {
    expect(typeof BaseTooltip).toBe("function");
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
