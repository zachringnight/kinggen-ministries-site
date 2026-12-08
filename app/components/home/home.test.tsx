import { cleanup, render, screen } from "@testing-library/react";
import type { AnchorHTMLAttributes, ImgHTMLAttributes } from "react";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import Home from "../../page";
import HomeHero from "./HomeHero";
import InstagramFan from "./InstagramFan";

vi.mock("next/link", () => ({
  default: ({ children, ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) => <a {...props}>{children}</a>,
}));

vi.mock("next/image", () => ({
  default: ({ priority: _p, alt = "", ...props }: ImgHTMLAttributes<HTMLImageElement> & { priority?: boolean }) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img alt={alt} {...props} />
  ),
}));

afterEach(cleanup);

beforeAll(() => {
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

describe("HomeHero", () => {
  it("home hero has one h1 with the gold accent and marks itself for the header overlay", () => {
    const { container } = render(<HomeHero referralsOpen={false} />);

    const headings = screen.getAllByRole("heading", { level: 1 });
    expect(headings).toHaveLength(1);
    expect(headings[0].querySelector("em")?.textContent).toBe("for women");
    expect(headings[0].textContent).toBe("Free Gospel-centered counseling for women.");
    expect(container.querySelector("section")?.hasAttribute("data-header-overlay")).toBe(true);
  });

  it("Client Information is the gold action", () => {
    render(<HomeHero referralsOpen={false} />);

    const link = screen.getByRole("link", { name: /Client Information/ });
    expect(link.getAttribute("href")).toBe("/get-support");
    expect(link.className).toContain("btn-gold-sweep");
  });
});

describe("Home page", () => {
  it("home has exactly one h1 and the section h2s in order", () => {
    render(<Home />);

    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    const h2s = screen.getAllByRole("heading", { level: 2 }).map((h) => h.textContent);
    expect(h2s).toEqual([
      "About our ministry",
      "Our services",
      "Sustaining compassionate, Gospel-centered care for the women KingGen serves.",
      "Encouragement on Instagram",
      "Invite LeeAnn to speak",
      "Help sustain care for women in need",
    ]);
  });

  it("donate panel marks the footer overlap and keeps the EIN", () => {
    const { container } = render(<Home />);

    const panel = container.querySelector("[data-overlap-footer]");
    expect(panel).not.toBeNull();
    expect(panel?.textContent).toContain("33-3032264");
  });

  it("keeps the phone swipe hint for the Instagram highlights", () => {
    render(<Home />);

    expect(screen.getByText("Swipe to explore highlights.")).toBeTruthy();
  });

  it("fanned Instagram cards come forward on keyboard focus, not only on hover", () => {
    const highlights = [1, 2, 3].map((n) => ({ src: `/i${n}.jpg`, alt: "", title: `Post ${n}`, href: "#" }));
    const { container } = render(<InstagramFan highlights={highlights} />);
    const fanned = container.querySelectorAll('[class*="w-[270px]"]');

    expect(fanned).toHaveLength(3);
    for (const card of fanned) {
      expect(card.className).toContain("focus-within:z-20");
      expect(card.className).toContain("focus-within:rotate-0");
    }
  });
});
