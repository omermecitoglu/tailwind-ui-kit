import { describe, expect, it } from "vitest";
import { ToastProvider } from "../providers";
import { BaseToast, createToastManager, useToast } from ".";

describe("BaseToast", () => {
  it("must expose its root and parts", () => {
    expect(typeof BaseToast.Root).toBe("function");
    for (const part of [
      BaseToast.Provider,
      BaseToast.Viewport,
      BaseToast.Content,
      BaseToast.Title,
      BaseToast.Description,
      BaseToast.Action,
      BaseToast.Close,
      BaseToast.Arrow,
    ]) {
      expect(typeof part).toBe("function");
    }
  });

  it("must export its provider and hooks", () => {
    expect(typeof ToastProvider).toBe("function");
    expect(typeof useToast).toBe("function");
  });
});

describe("createToastManager", () => {
  it("must return a manager with the kit's methods", () => {
    const manager = createToastManager();
    for (const method of [manager.add, manager.close, manager.update, manager.promise]) {
      expect(typeof method).toBe("function");
    }
  });
});
