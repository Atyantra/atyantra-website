// Guards the brief's honesty rules (docs/rework-2026-12.md, section 6): retired
// names and overclaiming words must not appear anywhere in site source.
import { describe, expect, it } from "vitest";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const ROOTS = ["app", "components", "content", "lib"];

function files(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) return files(p);
    return /\.(tsx?|css)$/.test(name) ? [p] : [];
  });
}

const BANNED = [
  /truvigil/i,
  /jenny/i,
  /autonaas/i,
  /autonomous/i,
  /reimagined/i,
  /transformed/i,
  /revolutionary/i,
  /next-generation/i,
  /self-healing/i,
  /zero-touch/i,
  /air-gapped/i,
  /sd-wan/i,
  /whitepaper/i,
  /request demo/i,
  /\bJNI\b/, // the product is written jNI
];

describe("site copy follows the claims rules", () => {
  const all = ROOTS.flatMap(files).filter((f) => !f.endsWith("next.config.ts"));

  it("finds source files", () => {
    expect(all.length).toBeGreaterThan(10);
  });

  for (const pattern of BANNED) {
    it(`no ${pattern}`, () => {
      const hits = all.filter((f) => pattern.test(readFileSync(f, "utf8")));
      expect(hits).toEqual([]);
    });
  }

  it("no percentages or numeric speed claims", () => {
    // Copy lives in content/ and page files; CSS and image code use % legitimately.
    const copy = all.filter((f) => f.startsWith("content") || /page\.tsx$/.test(f));
    const hits = copy.filter((f) => /\d+\s?%|\d+x faster|MTTR|uptime/i.test(readFileSync(f, "utf8")));
    expect(hits).toEqual([]);
  });
});
