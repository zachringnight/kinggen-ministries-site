import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import AccentHeadline from "../../premium/AccentHeadline";
import { MotionReady, Reveal, StoneMark, stagger } from ".";

vi.mock("next/image", () => ({
  default: ({ priority: _p, alt = "", ...props }: { priority?: boolean; alt?: string; [k: string]: unknown }) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img alt={alt} {...props} />
  ),
}));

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

  it("keeps delayed content visible and mounts no scroll observer", () => {
    stubMotion(false);
    const { container } = render(
      <Reveal as="section" delay={400}>
        Already visible
      </Reveal>,
    );
    expect(container.querySelector("section")?.textContent).toBe("Already visible");
    expect(container.querySelector("[data-reveal]")).toBeNull();
    expect(observerCallback).toBeNull();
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

  it("AccentHeadline keeps a real space between masked lines", () => {
    const text = "Free Gospel-centered counseling for women in need.";
    render(<AccentHeadline text={text} accent="for women" lines />);

    const heading = screen.getByRole("heading", { level: 1 });
    const lines = heading.querySelectorAll(".headline-line");
    expect(lines).toHaveLength(3);
    for (const line of lines) {
      expect(line.textContent).toBe(line.textContent?.trim());
      expect(line.nextSibling === null || line.nextSibling.textContent === " ").toBe(true);
    }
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

describe("StoneMark", () => {
  it("StoneMark hides the decorative image from screen readers and only animates when asked", () => {
    const { container, rerender } = render(<StoneMark size="hero" />);
    const wrapper = container.firstElementChild as HTMLElement;

    expect(wrapper.getAttribute("aria-hidden")).toBe("true");
    expect(wrapper.className).not.toContain("stone-build");

    rerender(<StoneMark size="hero" animate />);
    expect((container.firstElementChild as HTMLElement).className).toContain("stone-build");
  });
});
