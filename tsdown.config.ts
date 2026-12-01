import { defineConfig } from "tsdown";

export default defineConfig({
  outDir: "dist",
  entry: [
    "src/components/**/*",
    "src/hooks/**/*",
    "src/utils/**/*",
    "!src/**/*.test.ts",
    "!src/**/*.stories.tsx",
  ],
  format: ["esm"],
  dts: true,
  unbundle: true,
  fixedExtension: false,
  clean: true,
  deps: {
    neverBundle: [
      "cn",
      "zod",
    ],
  },
  tsconfig: "tsconfig.app.json",
});
