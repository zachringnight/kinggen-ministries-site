import { cleanup, render } from "@testing-library/react";
import type { AnchorHTMLAttributes, ImgHTMLAttributes } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import GetSupport from "./page";

vi.mock("next/link", () => ({
  default: ({ children, ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) => <a {...props}>{children}</a>,
}));

vi.mock("next/image", () => ({
  default: ({ priority: _p, alt = "", ...props }: ImgHTMLAttributes<HTMLImageElement> & { priority?: boolean }) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img alt={alt} {...props} />
  ),
}));

beforeEach(() => {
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

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("Client Information page", () => {
  it("crisis strip is the first section after the hero and keeps both 988 links", () => {
    const { container } = render(<GetSupport />);
    const sections = Array.from(container.querySelectorAll("section"));

    expect(sections[0].hasAttribute("data-header-overlay")).toBe(true);
    const crisis = sections[1];
    expect(crisis.querySelector('a[href="tel:988"]')).not.toBeNull();
    expect(crisis.querySelector('a[href="sms:988"]')).not.toBeNull();
  });
});
