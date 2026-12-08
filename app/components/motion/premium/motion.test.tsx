import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import AccentHeadline from "../../premium/AccentHeadline";
import { MotionReady, Reveal, stagger } from ".";

let observerCallback: IntersectionObserverCallback | null = null;

function stubMotion(reduce: boolean) {
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      constructor(cb: IntersectionObserverCallback) {
        observerCallback = cb;
      }
      observe() {}
      unobserve() {}
      disconnect() {}
      takeRecords() {
        return [];
      }
    },
  );
  vi.stubGlobal("matchMedia", (query: string) => ({
    matches: reduce && query.includes("reduce"),
    media: query,
    addEventListener() {},
    removeEventListener() {},
  }));
}

beforeEach(() => {
  observerCallback = null;
  document.documentElement.classList.remove("motion-ready");
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("Reveal", () => {
  it("Reveal content has no inline opacity and is in the DOM before observing", () => {
    stubMotion(false);
    const { container } = render(<Reveal>Visible text</Reveal>);

    expect(screen.getByText("Visible text")).toBeTruthy();
    expect(container.innerHTML).not.toContain("opacity");
  });

  it("Reveal adds is-revealed when intersecting", () => {
    stubMotion(false);
    render(<Reveal>Reveal me</Reveal>);
    const el = screen.getByText("Reveal me");

    act(() => {
      observerCallback?.(
        [{ isIntersecting: true, target: el } as unknown as IntersectionObserverEntry],
        {} as IntersectionObserver,
      );
    });

    expect(el.className).toContain("is-revealed");
  });

  it("stagger caps at 400ms", () => {
    expect(stagger(3)).toBe(210);
    expect(stagger(10)).toBe(400);
  });
});

describe("MotionReady", () => {
  it("MotionReady marks the document when motion is allowed", () => {
    stubMotion(false);
    render(<MotionReady />);

    expect(document.documentElement.classList.contains("motion-ready")).toBe(true);
  });

  it("MotionReady does not mark the document under reduced motion", () => {
    stubMotion(true);
    render(<MotionReady />);

    expect(document.documentElement.classList.contains("motion-ready")).toBe(false);
  });
});

describe("AccentHeadline", () => {
  it("AccentHeadline wraps the accent phrase in em", () => {
    const text = "Free Gospel-centered counseling for women.";
    render(<AccentHeadline text={text} accent="for women." />);

    const heading = screen.getByRole("heading", { level: 1 });
    expect(heading.querySelector("em")?.textContent).toBe("for women.");
    expect(heading.textContent).toBe(text);
  });

  it("AccentHeadline renders plain text when the accent is missing", () => {
    const text = "Free Gospel-centered counseling for women.";
    render(<AccentHeadline text={text} accent="for men." lines />);

    const heading = screen.getByRole("heading", { level: 1 });
    expect(heading.querySelector("em")).toBeNull();
    expect(heading.textContent).toBe(text);
  });
});
