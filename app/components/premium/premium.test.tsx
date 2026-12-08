import { cleanup, render, screen } from "@testing-library/react";
import type { AnchorHTMLAttributes, ImgHTMLAttributes } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import Button from "../Button";
import Section from "../Section";
import InnerPageHero from "../InnerPageHero";
import { PageHero } from "../Hero";
import { BentoGrid, BentoItem, CertificatePanel, Eyebrow, PaperPanel } from ".";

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

describe("premium primitives", () => {
  it("Eyebrow renders a decorative rule and the label", () => {
    const { container } = render(<Eyebrow>OUR IMPACT</Eyebrow>);

    expect(screen.getByText("OUR IMPACT")).toBeTruthy();
    expect(container.querySelector('[aria-hidden="true"]')).not.toBeNull();
  });

  it("Eyebrow uses the AA gold by default and can render as a heading", () => {
    render(
      <>
        <Eyebrow>Plain label</Eyebrow>
        <Eyebrow as="h2">Mission statement</Eyebrow>
      </>,
    );

    expect(screen.getByText("Plain label").parentElement?.className).toContain("text-brand-gold-deep");
    expect(screen.getByRole("heading", { level: 2, name: "Mission statement" })).toBeTruthy();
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

  it("sanctuary section is dark and renders a glow when asked", () => {
    const { container } = render(
      <Section variant="sanctuary" glow="left">
        Dark
      </Section>,
    );

    const section = container.querySelector("section");
    expect(section?.className).toContain("section-dark");
    expect(container.querySelector(".gold-glow")).not.toBeNull();
  });

  it("paper section is light without a dark overlay", () => {
    const { container } = render(<Section variant="paper">Light</Section>);

    expect(container.querySelector("section")?.className).toContain("section-light");
    expect(container.querySelector(".brand-surface-dark-overlay")).toBeNull();
  });

  it("overlapTop pulls the section up", () => {
    const { container } = render(
      <Section variant="paper" overlapTop>
        Strip
      </Section>,
    );

    expect(container.querySelector("section")?.className).toContain("-mt-16");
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

describe("inner page hero", () => {
  it("InnerPageHero keeps one h1, the eyebrow and marks the header overlay", () => {
    const { container } = render(
      <InnerPageHero title="Our Services" subtitle="Care for women" eyebrow="What we offer" />,
    );

    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getByRole("heading", { level: 1, name: "Our Services" })).toBeTruthy();
    expect(screen.getByText("What we offer")).toBeTruthy();
    const section = container.querySelector("section");
    expect(section?.hasAttribute("data-header-overlay")).toBe(true);
    expect(section?.className).toContain("hero-curve");
  });

  it("PageHero renders through the same premium inner hero", () => {
    const { container } = render(<PageHero title="Privacy" />);

    expect(screen.getByRole("heading", { level: 1, name: "Privacy" })).toBeTruthy();
    expect(container.querySelector("section")?.hasAttribute("data-header-overlay")).toBe(true);
  });
});
