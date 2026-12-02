import { act, createElement } from "react";
import { hydrateRoot } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import BaseDateTimePicker from "./BaseDateTimePicker";
import { isoToLocal } from "./dateTimeLocal";

// Lets `act` wait for the hydration to finish
(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const iso = "2026-11-30T11:00:00.000Z";

const picker = () => createElement(BaseDateTimePicker, { "name": "startsAt", "defaultValue": iso, "aria-label": "Starts at" });

describe("BaseDateTimePicker on the server", () => {
  afterEach(() => {
    document.body.innerHTML = "";
    vi.restoreAllMocks();
  });

  it("renders the visible input empty and the hidden input with the ISO value", () => {
    const container = document.createElement("div");
    container.innerHTML = renderToString(picker());
    const hidden = container.querySelector<HTMLInputElement>("input[type=hidden]");
    const visible = container.querySelector<HTMLInputElement>("input[type=datetime-local]");
    expect(hidden?.name).toBe("startsAt");
    expect(hidden?.value).toBe(iso);
    expect(visible?.value).toBe("");
    expect(visible?.hasAttribute("name")).toBe(false);
  });

  it("hydrates without a mismatch and then shows the local time", async () => {
    const container = document.createElement("div");
    container.innerHTML = renderToString(picker());
    document.body.append(container);

    const consoleError = vi.spyOn(console, "error");
    const onRecoverableError = vi.fn();
    await act(() => {
      hydrateRoot(container, picker(), { onRecoverableError });
    });

    expect(onRecoverableError).not.toHaveBeenCalled();
    expect(consoleError).not.toHaveBeenCalled();
    const visible = container.querySelector<HTMLInputElement>("input[type=datetime-local]");
    expect(visible?.value).toBe(isoToLocal(iso));
    expect(container.querySelectorAll("[name=startsAt]")).toHaveLength(1);
  });
});
