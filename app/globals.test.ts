import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const css = readFileSync(resolve(__dirname, "globals.css"), "utf8");
const layout = readFileSync(resolve(__dirname, "layout.tsx"), "utf8");

/** Text of the first `@layer <name> { ... }` block, brace-matched. */
function layerBlock(name: string) {
  const start = css.indexOf(`@layer ${name} {`);
  if (start === -1) return "";
  let depth = 0;
  for (let i = css.indexOf("{", start); i < css.length; i++) {
    if (css[i] === "{") depth++;
    if (css[i] === "}" && --depth === 0) return css.slice(start, i + 1);
  }
  return "";
}

function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

function token(name: string) {
  return css.match(new RegExp(`--${name}:\\s*(#[0-9a-fA-F]{6})`))?.[1] ?? "";
}

describe("global styles", () => {
  it("header shell stays sticky (no unlayered position rule overriding the sticky utility)", () => {
    const shellRules = [...css.matchAll(/\.brand-nav-shell\s*\{([^}]*)\}/g)].map((m) => m[1]);

    expect(shellRules.length).toBeGreaterThan(0);
    for (const body of shellRules) {
      const position = body.match(/position:\s*([a-z-]+)/)?.[1];
      expect(position === undefined || position === "sticky").toBe(true);
    }
  });

  it("premium component classes sit in @layer components so Tailwind utilities can override them", () => {
    const components = layerBlock("components");

    for (const selector of [".glass-panel", ".paper-panel", ".surface-sanctuary", ".accent-italic"]) {
      expect(components).toContain(selector);
    }
    expect(components).not.toContain("data-overlap-footer");
  });

  it("hero animations are gated on motion preference, not on hydration", () => {
    expect(css).not.toMatch(/\.motion-ready \.(headline-line|stone-build)/);
    expect(css).toMatch(/@media \(prefers-reduced-motion: no-preference\)[^@]*headline-line-inner/);
  });

  it("keeps routes and sections visible on load and on scroll", () => {
    expect(layout).not.toContain("<MotionReady");
    expect(css).not.toContain("@keyframes route-fade");
    expect(css).not.toContain(".motion-ready [data-reveal]");
    expect(css).not.toContain(".btn-gold-sweep");
  });

  it("shares the stationary fan across widths and keeps page scrolling available on phones", () => {
    expect(css).toMatch(/\[data-card-stack\]\s*\{[^}]*grid-template-columns: 1fr/);
    expect(css).toContain("touch-action: pan-y pinch-zoom");
  });

  it("in-page anchors clear the sticky header", () => {
    expect(css).toMatch(/scroll-padding-top:\s*calc\(var\(--header-h\)/);
  });

  it("eyebrow gold passes AA for small text on cream and white", () => {
    const deep = token("brand-gold-deep");

    expect(contrast(deep, token("brand-cream"))).toBeGreaterThanOrEqual(4.5);
    expect(contrast(deep, "#ffffff")).toBeGreaterThanOrEqual(4.5);
  });

  it("loads real Cormorant italic at the weight the accent uses", () => {
    const cormorant = layout.slice(
      layout.indexOf("Cormorant_Garamond({"),
      layout.indexOf("});", layout.indexOf("Cormorant_Garamond({")),
    );

    expect(cormorant).toContain('style: ["normal", "italic"]');
    expect(css).toMatch(/\.accent-italic\s*\{[^}]*font-weight:\s*600/);
  });

  it("heroes pull up under the header's bottom border too, so no 1px strip shows above them", () => {
    const rule = css.match(/\.hero-under-header\s*\{([^}]*)\}/)?.[1] ?? "";

    expect(rule).toMatch(/margin-top:\s*calc\(-1 \* var\(--header-h\) - 1px\)/);
    expect(rule).toMatch(/padding-top:\s*calc\(var\(--header-h\) \+ 1px\)/);
  });

  it("header overlay is decided by CSS from the first paint, not after hydration", () => {
    const variant = css.match(/@custom-variant nav-overlay[^]*?\n\}/)?.[0] ?? "";

    expect(variant).toContain("body:has([data-header-overlay])");
    expect(variant).toContain('[data-solid="true"]');
    expect(css).not.toContain('[data-overlay="true"]');
  });
});
