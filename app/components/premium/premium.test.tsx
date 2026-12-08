import { cleanup, render, screen } from "@testing-library/react";
import type { AnchorHTMLAttributes } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import Button from "../Button";
import { BentoGrid, BentoItem, CertificatePanel, Eyebrow, PaperPanel } from ".";

vi.mock("next/link", () => ({
  default: ({ children, ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) => <a {...props}>{children}</a>,
}));

afterEach(cleanup);

describe("premium primitives", () => {
  it("Eyebrow renders a decorative rule and the label", () => {
    const { container } = render(<Eyebrow>OUR IMPACT</Eyebrow>);

    expect(screen.getByText("OUR IMPACT")).toBeTruthy();
    expect(container.querySelector('[aria-hidden="true"]')).not.toBeNull();
  });

  it("CertificatePanel renders heading at the requested level with a decorative seal", () => {
    const { container } = render(
      <CertificatePanel title="Services & Referrals" headingLevel={2}>
        <p>Body</p>
      </CertificatePanel>,
    );

    expect(screen.getByRole("heading", { level: 2, name: "Services & Referrals" })).toBeTruthy();
    expect(container.querySelector('[data-seal][aria-hidden="true"]')).not.toBeNull();
  });

  it("BentoItem feature span applies the 7-column row-span-2 classes", () => {
    render(
      <BentoGrid>
        <BentoItem span="feature">Feature</BentoItem>
      </BentoGrid>,
    );

    const item = screen.getByText("Feature");
    expect(item.className).toContain("md:col-span-7");
    expect(item.className).toContain("md:row-span-2");
  });

  it("PaperPanel defaults to a top gold hairline", () => {
    render(<PaperPanel>Paper</PaperPanel>);

    expect(screen.getByText("Paper").className).toContain("gold-hairline");
  });

  it("gold Button carries the sweep class and other variants do not", () => {
    render(
      <>
        <Button href="/get-support" variant="gold">
          Gold action
        </Button>
        <Button href="/about">Green action</Button>
      </>,
    );

    expect(screen.getByRole("link", { name: "Gold action" }).className).toContain("btn-gold-sweep");
    expect(screen.getByRole("link", { name: "Green action" }).className).not.toContain("btn-gold-sweep");
  });
});
