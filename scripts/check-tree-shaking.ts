/* eslint-disable no-console -- a command-line check that reports to the terminal */
// Every export must be tree-shakable: a bundle that uses one export (or one part of a namespace, e.g. `BaseMenu.Popup`)
// may contain only the dist files that export really imports, never its siblings in the barrel or the namespace.
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { build as esbuild } from "esbuild";
import { build as rolldown } from "rolldown";

type PackageJson = { exports: Record<string, string | { import: string }> };

const root = path.resolve(import.meta.dirname, "..");
const pkg = JSON.parse(await readFile(path.join(root, "package.json"), "utf8")) as PackageJson;
const runtimeHelpers = path.join(root, "dist/_virtual");
const isBare = (id: string) => !id.startsWith(".") && !path.isAbsolute(id) && !id.startsWith("\0");

/** Static imports of a dist file, resolved to absolute paths. Bare imports (dependencies) are skipped. */
const importsOf = async (file: string) => {
  const code = await readFile(file, "utf8");
  return [...code.matchAll(/^(?:(?:import|export)\s[^;]*?from\s*|import\s*)"([^"]+)";?$/gm)]
    .map(match => match[1])
    .filter(specifier => !isBare(specifier))
    .map(specifier => path.resolve(path.dirname(file), specifier));
};

const parseNames = (list: string) => list.split(",").map(entry => entry.trim()).filter(Boolean)
  .map(entry => {
    const [original, alias = original] = entry.split(/\s+as\s+/);
    return { original, alias };
  });

/** The dist file that defines the export `name` of `file`, following imports and re-exports. */
const definingFile = async (file: string, name: string): Promise<string> => {
  const code = await readFile(file, "utf8");
  const resolve = (specifier: string) => path.resolve(path.dirname(file), specifier);
  for (const [, list, from] of code.matchAll(/^export \{([^}]*)\} from "([^"]+)";$/gm)) {
    const reexport = parseNames(list).find(({ alias }) => alias === name);
    if (reexport) return definingFile(resolve(from), reexport.original);
  }
  const exportList = code.match(/^export \{([^}]*)\};$/m)?.[1] ?? "";
  const local = parseNames(exportList).find(({ alias }) => alias === name)?.original ?? name;
  for (const [, clause, from] of code.matchAll(/^import ([^"]+?) from "([^"]+)";$/gm)) {
    if (isBare(from)) continue;
    if (clause.match(/^\w+/)?.[0] === local) return resolve(from);
    const named = parseNames(clause.match(/\{([^}]*)\}/)?.[1] ?? "").find(({ alias }) => alias === local);
    if (named) return definingFile(resolve(from), named.original);
  }
  return file;
};

/** Every kit file a module needs: itself and its static imports, transitively. */
const closure = async (file: string, seen = new Set<string>()) => {
  if (seen.has(file)) return seen;
  seen.add(file);
  for (const imported of await importsOf(file)) await closure(imported, seen);
  return seen;
};

const kitFiles = (files: string[]) => new Set(files.filter(file => file.startsWith(root) && !file.startsWith(runtimeHelpers)));

const bundleWithRolldown = async (entry: string) => {
  const output = await rolldown({ input: entry, external: isBare, write: false, logLevel: "silent" });
  return kitFiles(output.output.flatMap(chunk => (chunk.type === "chunk"
    ? Object.entries(chunk.modules).filter(([, info]) => info.renderedLength > 0).map(([id]) => id)
    : [])));
};

const bundleWithEsbuild = async (entry: string) => {
  const result = await esbuild({
    entryPoints: [entry],
    bundle: true,
    write: false,
    format: "esm",
    packages: "external",
    metafile: true,
    logLevel: "silent",
  });
  return kitFiles(Object.values(result.metafile.outputs).flatMap(output => Object.entries(output.inputs)
    .filter(([, info]) => info.bytesInOutput > 0)
    .map(([input]) => path.resolve(input))));
};

const bundlers = { rolldown: bundleWithRolldown, esbuild: bundleWithEsbuild };
const workDir = await mkdtemp(path.join(tmpdir(), "tree-shaking-"));
const failures: string[] = [];
let checked = 0;

try {
  for (const [subpath, target] of Object.entries(pkg.exports)) {
    if (typeof target === "string") continue;
    const barrel = path.join(root, target.import);
    const barrelModule = await import(barrel) as Record<string, unknown>;
    for (const name of Object.keys(barrelModule)) {
      const value = barrelModule[name];
      const isNamespace = Object.prototype.toString.call(value) === "[object Module]";
      const members = isNamespace ? Object.keys(value as object) : [null];
      const namespaceFile = isNamespace ? await definingFile(barrel, name) : null;
      for (const member of members) {
        const usage = member ? `${name}.${member}` : name;
        const definedIn = member ? await definingFile(namespaceFile!, member) : await definingFile(barrel, name);
        const expected = kitFiles([...await closure(definedIn)]);
        const entry = path.join(workDir, "entry.js");
        await writeFile(entry, `import { ${name} } from ${JSON.stringify(barrel)};\nconsole.log(${usage});\n`);
        for (const [bundlerName, bundle] of Object.entries(bundlers)) {
          const extra = [...await bundle(entry)].filter(file => !expected.has(file));
          if (extra.length > 0) {
            const files = extra.map(file => path.relative(root, file)).join(", ");
            failures.push(`${bundlerName}: ${usage} from ".${subpath.slice(1)}" also bundles ${files}`);
          }
        }
        checked++;
      }
    }
  }
} finally {
  await rm(workDir, { recursive: true });
}

if (failures.length > 0) {
  console.error(`${failures.length} exports are not tree-shakable:`);
  for (const failure of failures) console.error(`  ${failure}`);
  process.exit(1);
}

console.log(`Checked ${checked} exports with ${Object.keys(bundlers).join(" and ")}: each bundles only what it imports.`);
