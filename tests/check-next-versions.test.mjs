import assert from "node:assert/strict";
import test from "node:test";
import { checkNextVersions } from "../scripts/check-next-versions.mjs";

function fixture(version = "15.5.29") {
  const packages = {
    "": { dependencies: { next: "^15.5.29" } },
    "node_modules/next": { version },
    "node_modules/eslint-config-next": { version },
  };
  const readInstalled = (path) => {
    const key = path.replace(/\/package\.json$/, "");
    return { name: key.split("node_modules/").at(-1), ...packages[key] };
  };
  return { packages, readInstalled };
}

for (const version of ["15.5.29", "15.5.30"]) {
  test(`accepts an installed stable ${version}`, () => {
    const { packages, readInstalled } = fixture(version);
    assert.equal(checkNextVersions({ packages }, readInstalled).length, 2);
  });
}
for (const version of ["15.5.19", "15.5.28", "15.5.30-canary.1", "15.6.1", "16.0.0"]) {
  test(`rejects resolved ${version} even with a good declared range`, () => {
    const { packages, readInstalled } = fixture(version);
    assert.throws(() => checkNextVersions({ packages }, readInstalled), /expected stable/);
  });
}
test("rejects a stale nested or aliased copy", () => {
  for (const path of ["node_modules/a/node_modules/next", "node_modules/other-next"]) {
    const { packages, readInstalled } = fixture();
    packages[path] = { name: "next", version: "15.5.19" };
    assert.throws(() => checkNextVersions({ packages }, readInstalled), /expected stable/);
  }
});
test("rejects missing or divergent installations", () => {
  const { packages, readInstalled } = fixture();
  assert.throws(() => checkNextVersions({ packages }, () => ({ name: "next", version: "15.5.28" })), /installed/);
  delete packages["node_modules/next"];
  assert.throws(() => checkNextVersions({ packages }, readInstalled), /Missing next/);
});
test("checks other platforms' locked SWC versions even when their binaries are absent", () => {
  const { packages, readInstalled } = fixture();
  const swc = "node_modules/@next/swc-win32-x64-msvc";
  packages[swc] = { version: "15.5.29", optional: true };
  const read = (file) => {
    if (file.startsWith(`${swc}/`)) throw Object.assign(new Error("not installed"), { code: "ENOENT" });
    return readInstalled(file);
  };
  assert.equal(checkNextVersions({ packages }, read).length, 2);
  packages[swc].version = "15.5.28";
  assert.throws(() => checkNextVersions({ packages }, read), /expected stable/);
});
