import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import type { AnchorHTMLAttributes, ImgHTMLAttributes } from "react";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import Home from "../../page";
import HomeHero from "./HomeHero";
import InstagramHighlights from "./InstagramHighlights";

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
    expect(link.className).toContain("bg-brand-gold");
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

  it("starts the phone fan in the center and cycles in both directions", () => {
    render(<Home />);

    const status = screen.getByRole("status");
    expect(within(status).getByText("2 of 3")).toBeTruthy();
    expect(within(status).getByText("Hope for everyday life")).toBeTruthy();
    const next = screen.getByRole("button", { name: "Next highlight" });
    fireEvent.click(next);
    expect(within(status).getByText("3 of 3")).toBeTruthy();
    expect(within(status).getByText("Prayer and support")).toBeTruthy();
    fireEvent.click(next);
    expect(within(status).getByText("1 of 3")).toBeTruthy();
    expect(within(status).getByText("Scripture encouragement")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Previous highlight" }));
    expect(document.querySelector("[data-front]")).toBe(document.querySelector("[data-card-stack]")?.lastElementChild);
  });

  it("presents one complete, linked artwork per Instagram highlight", () => {
    const highlights = [1, 2, 3].map((n) => ({
      src: `/i${n}.jpg`,
      alt: `Art ${n}`,
      title: `Post ${n}`,
      href: `/p/${n}`,
    }));
    render(<InstagramHighlights highlights={highlights} />);

    expect(screen.getAllByRole("link")).toHaveLength(highlights.length);
    expect(screen.getAllByRole("link")[0].closest("[data-card-stack]")?.children).toHaveLength(3);
    for (const highlight of highlights) {
      const image = screen.getByRole("img", { name: highlight.alt });
      expect(image.className).toContain("object-contain");
      expect(image.closest("a")?.getAttribute("href")).toBe(highlight.href);
    }
  });
});
