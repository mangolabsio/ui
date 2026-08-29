/**
 * This package ships source, so a consumer's bundler resolves every import in
 * it. `@/lib/utils` means nothing there: the alias belongs to whichever app is
 * compiling, and an app that does not happen to define the same one fails at
 * build with a module it cannot find. So imports inside src/ are relative.
 *
 * `shadcn add` writes the aliased form, because that is the right form in an
 * app. Run this after adding a component; `--check` is the same rule as a test
 * and is part of `verify`, so a forgotten run fails here rather than in
 * somebody else's project.
 */
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../src/", import.meta.url));
const check = process.argv.includes("--check");

const rewrite = (text, dir) =>
  text
    .replace(/(["'])@\/components\/ui\//g, "$1./")
    .replace(/(["'])@\/components\//g, "$1./")
    .replace(/(["'])@\/lib\//g, dir === "components" ? "$1../lib/" : "$1./");

const offenders = [];

for (const dir of ["components", "lib"]) {
  for (const name of readdirSync(join(root, dir))) {
    const path = join(root, dir, name);
    const before = readFileSync(path, "utf8");
    const after = rewrite(before, dir);
    if (before === after) continue;
    if (check) offenders.push(`${dir}/${name}`);
    else writeFileSync(path, after);
  }
}

if (check && offenders.length) {
  console.error(
    `Aliased imports in a package that ships source:\n  ${offenders.join("\n  ")}\n` +
      `Run: pnpm relativize`,
  );
  process.exit(1);
}

console.log(check ? "Imports are relative." : "Imports rewritten.");
