import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import type { AnchorHTMLAttributes, ImgHTMLAttributes } from "react";
import { renderToString } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import BackToTopButton from "./BackToTopButton";
import Footer from "./Footer";
import Header from "./Header";
import ServiceAvailabilityCard from "./ServiceAvailabilityCard";
import { siteConfig } from "../config/site";

vi.mock("next/navigation", () => ({
  usePathname: () => "/",
}));

vi.mock("next/link", () => ({
  default: ({ children, ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) => <a {...props}>{children}</a>,
}));

vi.mock("next/image", () => ({
  default: ({
    priority: _priority,
    alt = "",
    ...props
  }: ImgHTMLAttributes<HTMLImageElement> & { priority?: boolean }) => (
    // The real Next.js Image component ultimately renders an image in the browser.
    // eslint-disable-next-line @next/next/no-img-element
    <img alt={alt} {...props} />
  ),
}));

afterEach(() => {
  cleanup();
  document.body.style.overflow = "";
  Object.defineProperty(window, "innerWidth", { configurable: true, value: 1024 });
});

describe("public mobile UI", () => {
  it("opens the navigation as a focused modal and restores focus on Escape", async () => {
    render(
      <>
        <Header
          primaryLinks={[{ href: "/about", label: "About" }]}
          secondaryLinks={[{ href: "/privacy", label: "Privacy" }]}
        />
        <main id="main-content">Page content</main>
        <footer>Footer content</footer>
      </>,
    );

    const menuButton = screen.getByRole("button", { name: "Open menu" });
    fireEvent.click(menuButton);

    const drawer = screen.getByRole("dialog", { name: "Mobile navigation menu" });
    const closeButton = within(drawer).getByRole("button", { name: "Close navigation menu" });
    const main = document.querySelector<HTMLElement>("#main-content");
    const footer = document.querySelector<HTMLElement>("footer");
    const header = document.querySelector<HTMLElement>("header");

    await waitFor(() => expect(document.activeElement).toBe(closeButton));
    expect(header?.inert).toBe(true);
    expect(main?.inert).toBe(true);
    expect(footer?.inert).toBe(true);
    expect(within(drawer).queryByRole("link", { name: "Donate Now" })).toBeNull();

    closeButton.focus();
    fireEvent.keyDown(document, { key: "Tab", shiftKey: true });
    expect(document.activeElement).toBe(within(drawer).getByRole("link", { name: "Privacy" }));
    fireEvent.keyDown(document, { key: "Tab" });
    expect(document.activeElement).toBe(closeButton);

    fireEvent.keyDown(document, { key: "Escape" });

    await waitFor(() => expect(screen.queryByRole("dialog", { name: "Mobile navigation menu" })).toBeNull());
    expect(document.activeElement).toBe(menuButton);
    expect(header?.inert).toBe(false);
    expect(main?.inert).toBe(false);
    expect(footer?.inert).toBe(false);
  });

  it("closes the mobile modal and clears its side effects at the desktop breakpoint", async () => {
    Object.defineProperty(window, "innerWidth", { configurable: true, value: 390 });

    render(
      <>
        <Header primaryLinks={[{ href: "/about", label: "About" }]} secondaryLinks={[]} />
        <main id="main-content">Page content</main>
        <footer>Footer content</footer>
      </>,
    );

    fireEvent.click(screen.getByRole("button", { name: "Open menu" }));
    await screen.findByRole("dialog", { name: "Mobile navigation menu" });

    Object.defineProperty(window, "innerWidth", { configurable: true, value: 1024 });
    fireEvent(window, new Event("resize"));

    await waitFor(() => expect(screen.queryByRole("dialog", { name: "Mobile navigation menu" })).toBeNull());
    expect(document.body.style.overflow).toBe("");
    expect(document.querySelector<HTMLElement>("header")?.inert).toBe(false);
    expect(document.querySelector<HTMLElement>("#main-content")?.inert).toBe(false);
    expect(document.querySelector<HTMLElement>("footer")?.inert).toBe(false);
  });

  it("keeps the floating back-to-top control off narrow screens", () => {
    render(<BackToTopButton />);

    const button = screen.getByRole("button", { name: "Back to top" });
    expect(button.className).toContain("hidden");
    expect(button.className).toContain("md:inline-flex");
  });
});

describe("header overlay", () => {
  const setScroll = (y: number) => Object.defineProperty(window, "scrollY", { configurable: true, value: y });

  afterEach(() => setScroll(0));

  it("server markup already carries the overlay look, so hero pages never flash a solid header", () => {
    const html = renderToString(<Header primaryLinks={[{ href: "/about", label: "About" }]} secondaryLinks={[]} />);

    expect(html).toContain('data-solid="false"');
    expect(html).toContain("nav-overlay:bg-transparent");
    expect(html).toContain("nav-overlay:text-white");
  });

  it("header marks itself solid after scrolling", async () => {
    setScroll(0);
    render(
      <>
        <Header primaryLinks={[{ href: "/about", label: "About" }]} secondaryLinks={[]} />
        <section data-header-overlay="" />
      </>,
    );
    expect(document.querySelector("header")?.dataset.solid).toBe("false");

    setScroll(40);
    fireEvent.scroll(window);

    await waitFor(() => expect(document.querySelector("header")?.dataset.solid).toBe("true"));
  });

  it("header is solid while the mobile menu is open", async () => {
    render(<Header primaryLinks={[{ href: "/about", label: "About" }]} secondaryLinks={[]} />);
    fireEvent.click(screen.getByRole("button", { name: "Open menu" }));

    await waitFor(() => expect(document.querySelector("header")?.dataset.solid).toBe("true"));
  });
});

describe("closed service availability", () => {
  it("shows the Services & Referrals policy with the self-referral note last", () => {
    render(<ServiceAvailabilityCard showClientInformation />);

    expect(screen.getByRole("heading", { name: "Services & Referrals" })).toBeTruthy();
    const intro = screen.getByText(
      /referred through participating dioceses, churches, pastors, and ministry organizations/i,
    );
    const note = screen.getByText(/unable to accept unsolicited requests for appointments or direct self-referrals/i);
    const clientInformation = screen.getByRole("link", { name: "Client Information" });

    expect(screen.getByText("Please Note:")).toBeTruthy();
    expect(clientInformation.getAttribute("href")).toBe("/get-support");
    expect(screen.queryByText(/Venture Church/i)).toBeNull();
    expect(intro.compareDocumentPosition(note) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it("services policy panel is a certificate with the verbatim note", () => {
    const { container } = render(<ServiceAvailabilityCard showClientInformation />);
    const policy = siteConfig.serviceAvailability.referralPolicy;

    expect(container.querySelector('[data-seal][aria-hidden="true"]')).not.toBeNull();
    expect(container.textContent).toContain(policy.note);
    for (const paragraph of policy.paragraphs) expect(container.textContent).toContain(paragraph);
  });
});

describe("footer address", () => {
  it("links the address to Google Maps in a new tab", () => {
    render(<Footer />);
    const link = screen.getByRole("link", {
      name: "1540 Keller Parkway, Suite 108, Box 102, Keller, TX 76248 on Google Maps (opens in a new tab)",
    });
    expect(link.getAttribute("href")).toBe(
      "https://www.google.com/maps/search/?api=1&query=1540%20Keller%20Parkway%2C%20Keller%2C%20TX%2076248",
    );
    expect(link.getAttribute("target")).toBe("_blank");
  });
});
