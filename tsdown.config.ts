import { readFileSync } from "node:fs";
import { defineConfig } from "tsdown";
import ts from "typescript";
import type { Plugin } from "rolldown";

/**
 * Rolldown turns `export * as BaseMenu from "./BaseMenu"` into a runtime object with a getter for every part, and
 * bundlers can't see through that object: using one part would ship all of them. This plugin emits files that only
 * re-export (barrels and component namespaces) as written, so bundlers keep the native syntax they can tree-shake.
 */
const keepReExportModules = (): Plugin => ({
  name: "keep-re-export-modules",
  renderChunk(_code, chunk) {
    const id = chunk.facadeModuleId;
    if (!id?.endsWith(".ts") || chunk.fileName.endsWith(".d.ts")) return null;
    const source = readFileSync(id, "utf8");
    const file = ts.createSourceFile(id, source, ts.ScriptTarget.Latest);
    const onlyReExports = file.statements.every(statement => ts.isExportDeclaration(statement) && statement.moduleSpecifier);
    if (!onlyReExports) return null;
    const { outputText } = ts.transpileModule(source, {
      compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ESNext },
    });
    return outputText.replace(/(from\s+")(\.{1,2}\/[^"]+)(")/g, "$1$2.js$3");
  },
});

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
  plugins: [keepReExportModules()],
  // unbundle keeps one output file per source file, so "use client" survives;
  // Rolldown warns about it anyway.
  suppressWarnings: /MODULE_LEVEL_DIRECTIVE/,
});
