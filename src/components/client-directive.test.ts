import { describe, expect, it } from "vitest";

// The build is unbundled, so each file keeps its own directive.
// A component file without "use client" becomes a Server Component when a Server Component imports it.
const sources = import.meta.glob<string>(["./**/*.tsx", "!./**/*.stories.tsx"], {
  query: "?raw",
  import: "default",
  eager: true,
});

describe("component files", () => {
  it("must exist", () => {
    expect(Object.keys(sources).length).toBeGreaterThan(0);
  });

  it.each(Object.entries(sources))("%s must start with \"use client\"", (_, source) => {
    expect(source.trimStart()).toMatch(/^["']use client["'];?/);
  });
});
