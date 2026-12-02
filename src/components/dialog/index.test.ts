import { describe, expect, it } from "vitest";
import { BaseAlertDialog, BaseDialog, BaseDrawer, createAlertDialogHandle, createDialogHandle, createDrawerHandle } from ".";

describe("BaseDialog", () => {
  it("must expose its root and parts", () => {
    expect(typeof BaseDialog.Root).toBe("function");
    for (const part of [BaseDialog.Trigger, BaseDialog.Popup, BaseDialog.Title, BaseDialog.Description, BaseDialog.Close]) {
      expect(typeof part).toBe("function");
    }
  });
});

describe("createDialogHandle", () => {
  it("must not be open before a dialog is mounted", () => {
    expect(createDialogHandle().isOpen).toBe(false);
  });
});

describe("BaseAlertDialog", () => {
  it("must expose its root and parts", () => {
    expect(typeof BaseAlertDialog.Root).toBe("function");
    for (const part of [
      BaseAlertDialog.Trigger,
      BaseAlertDialog.Popup,
      BaseAlertDialog.Title,
      BaseAlertDialog.Description,
      BaseAlertDialog.Close,
    ]) {
      expect(typeof part).toBe("function");
    }
  });
});

describe("createAlertDialogHandle", () => {
  it("must not be open before an alert dialog is mounted", () => {
    expect(createAlertDialogHandle().isOpen).toBe(false);
  });
});

describe("BaseDrawer", () => {
  it("must expose its root and parts", () => {
    expect(typeof BaseDrawer.Root).toBe("function");
    for (const part of [
      BaseDrawer.Provider,
      BaseDrawer.IndentBackground,
      BaseDrawer.Indent,
      BaseDrawer.Trigger,
      BaseDrawer.SwipeArea,
      BaseDrawer.Popup,
      BaseDrawer.Content,
      BaseDrawer.Title,
      BaseDrawer.Description,
      BaseDrawer.Close,
    ]) {
      expect(typeof part).toBe("function");
    }
  });
});

describe("createDrawerHandle", () => {
  it("must not be open before a drawer is mounted", () => {
    expect(createDrawerHandle().isOpen).toBe(false);
  });
});
