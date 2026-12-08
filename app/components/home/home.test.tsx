import { cleanup, render, screen } from "@testing-library/react";
import type { AnchorHTMLAttributes, ImgHTMLAttributes } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import HomeHero from "./HomeHero";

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
