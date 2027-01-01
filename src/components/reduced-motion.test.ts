import { describe, expect, it } from "vitest";

// Every transition that moves, resizes or fades something must stop when the user prefers reduced motion.
// Transitions that only change colors (`transition-colors`) may stay.
const sources = import.meta.glob<string>(["./**/*.{ts,tsx}", "!./**/*.stories.tsx", "!./**/*.test.ts"], {
  query: "?raw",
  import: "default",
  eager: true,
});

const motion = /"transition-(?:all|transform|opacity|\[[^\]]+\])"/g;
const reduced = /"motion-reduce:transition-none"/g;

const animated = Object.entries(sources).filter(([, source]) => source.match(motion));

describe("components with motion", () => {
  it("must exist", () => {
    expect(animated.length).toBeGreaterThan(0);
  });

  it.each(animated)("%s must turn each transition off for reduced motion", (_, source) => {
    expect(source.match(reduced)?.length ?? 0).toBe(source.match(motion)?.length);
  });
});
