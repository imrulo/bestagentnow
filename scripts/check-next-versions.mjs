import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const readJson = (file) => JSON.parse(readFileSync(file, "utf8"));
const required = ["next", "eslint-config-next"];
const isFrameworkPackage = (name) =>
  required.includes(name) || ["@next/env", "@next/eslint-plugin-next"].includes(name) ||
  name.startsWith("@next/swc-");

// Inspect resolved entries (also nested/aliased copies), not dependency ranges.
export function checkNextVersions(lock, readInstalled) {
  const entries = lock.packages;
  for (const name of required) {
    if (!entries?.[`node_modules/${name}`]) throw new Error(`Missing ${name} in npm lock`);
  }
  const nextVersion = entries["node_modules/next"].version;
  const report = [];
  for (const [path, entry] of Object.entries(entries)) {
    if (!path) continue;
    const installedAs = path.split("node_modules/").at(-1);
    const name = entry.name ?? installedAs;
    if (!isFrameworkPackage(name) && !isFrameworkPackage(installedAs)) continue;
    const patch = /^15\.5\.(0|[1-9]\d*)$/.exec(entry.version);
    if (!patch || Number(patch[1]) < 29 || entry.version !== nextVersion) {
      throw new Error(`${path}: ${entry.version}; expected stable 15.5.29+ on 15.5, aligned with next`);
    }

    let installed;
    try {
      installed = readInstalled(`${path}/package.json`);
    } catch (error) {
      // npm ci omits optional SWC binaries for other OS/CPU combinations.
      if (error.code === "ENOENT" && entry.optional && name.startsWith("@next/swc-")) continue;
      throw error;
    }
    if (installed.name !== name || installed.version !== entry.version ||
        (required.includes(installedAs) && name !== installedAs)) {
      throw new Error(`${path}: installed ${installed.name}@${installed.version}, lock ${name}@${entry.version}`);
    }
    report.push(`${path}@${installed.version}`);
  }
  return report;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  console.log(checkNextVersions(readJson("package-lock.json"), readJson).join("\n"));
}
