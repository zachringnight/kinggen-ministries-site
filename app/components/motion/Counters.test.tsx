import { render } from "@testing-library/react";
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
});
