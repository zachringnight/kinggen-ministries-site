import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const css = readFileSync(resolve(__dirname, "globals.css"), "utf8");

describe("global styles", () => {
  it("header shell stays sticky (no unlayered position rule overriding the sticky utility)", () => {
    const shellRules = [...css.matchAll(/\.brand-nav-shell\s*\{([^}]*)\}/g)].map((m) => m[1]);

    expect(shellRules.length).toBeGreaterThan(0);
    for (const body of shellRules) {
      const position = body.match(/position:\s*([a-z-]+)/)?.[1];
      expect(position === undefined || position === "sticky").toBe(true);
    }
  });
});
