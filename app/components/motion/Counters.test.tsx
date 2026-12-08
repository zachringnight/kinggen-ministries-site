import { render } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { beforeAll, describe, expect, it, vi } from "vitest";
import { ImpactCounterSection } from "./Counters";

beforeAll(() => {
  // jsdom has no IntersectionObserver; useInView only needs the constructor to exist.
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      observe() {}
      unobserve() {}
      disconnect() {}
      takeRecords() {
        return [];
      }
    },
  );
});

const stat = (label: string) => ({ value: 1, staticValue: "1", animate: false, label });

describe("ImpactCounterSection", () => {
  it("uses one desktop column per stat so a short row stays centered", () => {
    const { container } = render(<ImpactCounterSection stats={[stat("A"), stat("B"), stat("C")]} />);
    const grid = container.firstElementChild as HTMLElement;

    expect(grid.className).toContain("md:grid-cols-3");
    expect(grid.className).not.toContain("md:grid-cols-4");
  });

  it("falls back to four desktop columns for longer lists", () => {
    const stats = ["A", "B", "C", "D", "E"].map(stat);
    const { container } = render(<ImpactCounterSection stats={stats} />);

    expect((container.firstElementChild as HTMLElement).className).toContain("md:grid-cols-4");
  });

  it("gold numerals start small enough that 501(c)(3) fits a 320px phone column", () => {
    const { container } = render(
      <ImpactCounterSection tone="gold" stats={[{ ...stat("Nonprofit"), staticValue: "501(c)(3)" }]} />,
    );
    const numeral = container.querySelector(".whitespace-nowrap") as HTMLElement;
    const min = numeral.className.match(/clamp\(([\d.]+)rem/)?.[1];

    // ~132px column at 320px; nine Cormorant glyphs run about 3.3em wide.
    expect(Number(min)).toBeLessThanOrEqual(2.25);
  });

  it("server markup shows the numbers fully, so they are not faded without JavaScript", () => {
    const html = renderToString(
      <ImpactCounterSection tone="gold" stats={[{ value: 100, suffix: "%", label: "Free services" }]} />,
    ).replace(/<!-- -->/g, "");

    expect(html).toContain("100%");
    expect(html).not.toMatch(/opacity:\s*0\.3/);
  });
});
