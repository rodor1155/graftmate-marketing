import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

// cross-spawn is a transitive dev dependency (via eslint). Versions 7.0.0–7.1.0
// are affected by Windows command/argument injection advisories
// (GHSA-ghv9-86vm-4v8m, GHSA-m6qr-m48x-3xhh, GHSA-w3gc-668g-rf8f), so the project
// pins it above that range via an npm override. This test guards against that
// fix being accidentally reverted to a vulnerable version.
const MIN_SAFE_VERSION = "7.1.2";

const projectRoot = join(import.meta.dirname, "..", "..");

function readJson<T>(relativePath: string): T {
  return JSON.parse(readFileSync(join(projectRoot, relativePath), "utf8")) as T;
}

/** Numerically compares two `major.minor.patch` version strings. */
function compareSemver(a: string, b: string): number {
  const pa = a.split(".").map(Number);
  const pb = b.split(".").map(Number);
  for (let i = 0; i < 3; i += 1) {
    if (pa[i] !== pb[i]) {
      return (pa[i] ?? 0) - (pb[i] ?? 0);
    }
  }
  return 0;
}

describe("cross-spawn dependency security", () => {
  it("overrides cross-spawn to the patched 7.x line in package.json", () => {
    const manifest = readJson<{ overrides?: Record<string, string> }>("package.json");
    expect(manifest.overrides?.["cross-spawn"]).toBe("^7.1.2");
  });

  it("resolves cross-spawn to a non-vulnerable version in the lockfile", () => {
    const lockfile = readJson<{
      packages: Record<string, { version?: string }>;
    }>("package-lock.json");
    const version = lockfile.packages["node_modules/cross-spawn"]?.version;

    expect(version, "cross-spawn is not resolved in the lockfile").toBeDefined();

    const resolved = version as string;
    expect(Number(resolved.split(".")[0]), "cross-spawn must stay on the 7.x line").toBe(7);
    expect(
      compareSemver(resolved, MIN_SAFE_VERSION),
      `cross-spawn ${resolved} is still in the vulnerable range (>= ${MIN_SAFE_VERSION} required)`,
    ).toBeGreaterThanOrEqual(0);
  });
});
