"use client";

import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { MenuIcon, XIcon, HeartIcon, ExternalLinkIcon } from "./Icons";
import Button from "./Button";
import { BrandMark } from "./Logo";
import { primaryNavLinks, secondaryNavLinks } from "../config/site";

interface HeaderLink {
  href: string;
  label: string;
  description?: string;
  external?: boolean;
}

interface HeaderProps {
  primaryLinks?: HeaderLink[];
  secondaryLinks?: HeaderLink[];
}

const defaultPrimaryLinks: HeaderLink[] = primaryNavLinks;
const defaultSecondaryLinks: HeaderLink[] = secondaryNavLinks;

export default function Header({
  primaryLinks = defaultPrimaryLinks,
  secondaryLinks = defaultSecondaryLinks,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const mobileMenuButtonRef = useRef<HTMLButtonElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  const isActiveLink = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Solid once scrolled or while the menu is open. Whether a hero sits under the
  // header is decided in CSS (the nav-overlay variant), so the server markup is
  // already right and hero pages never flash a solid bar before hydration.
  const solid = scrolled || mobileMenuOpen;

  const navLinkClass = (active: boolean) =>
    `relative px-3 py-2 font-medium transition-colors text-sm whitespace-nowrap rounded-lg after:absolute after:left-3 after:right-3 after:bottom-1 after:h-[2px] after:rounded-full after:bg-brand-gold after:origin-left after:transition-transform after:duration-300 ${
      active ? "after:scale-x-100" : "after:scale-x-0 hover:after:scale-x-100 focus-visible:after:scale-x-100"
    } ${
      active
        ? "text-brand-primary nav-overlay:text-white"
        : "text-brand-primary/85 hover:text-brand-primary nav-overlay:text-white/85 nav-overlay:hover:text-white"
    }`;

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const menuButton = mobileMenuButtonRef.current;
    const backgroundElements = [
      headerRef.current,
      ...Array.from(document.querySelectorAll<HTMLElement>("#main-content, footer, [aria-label='Back to top']")),
    ].filter((element): element is HTMLElement => Boolean(element));

    const getFocusableElements = () => {
      return Array.from(
        mobileMenuRef.current?.querySelectorAll<HTMLElement>(
          "a[href], button:not([disabled]), [tabindex]:not([tabindex='-1'])",
        ) ?? [],
      );
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
        return;
      }

      if (event.key !== "Tab") return;

      const focusableElements = getFocusableElements();
      if (focusableElements.length === 0) return;

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    backgroundElements.forEach((element) => {
      element.inert = true;
    });
    document.addEventListener("keydown", handleKeyDown);

    getFocusableElements()[0]?.focus();

    return () => {
      document.body.style.overflow = originalOverflow;
      backgroundElements.forEach((element) => {
        element.inert = false;
      });
      document.removeEventListener("keydown", handleKeyDown);
      menuButton?.focus();
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <header
        ref={headerRef}
        data-solid={solid ? "true" : "false"}
        className={`sticky top-0 z-50 brand-nav-shell transition-all duration-300 border-b nav-overlay:bg-transparent nav-overlay:border-transparent nav-overlay:shadow-none nav-overlay:backdrop-blur-none ${
          solid
            ? "bg-white/95 backdrop-blur-md shadow-sm border-brand-light/70"
            : "bg-white/92 backdrop-blur-sm border-brand-light/55"
        }`}
      >
        <nav className="relative z-10 container mx-auto px-4 lg:px-8">
          <div className="flex items-center h-12 md:h-14 gap-4">
            <Link
              href="/"
              className="flex min-h-11 items-center gap-2.5 flex-shrink-0 pr-1"
              aria-label="KingGen Ministries Home"
            >
              <span className="flex shrink-0 nav-overlay:hidden">
                <BrandMark theme="light" size={30} />
              </span>
              <span className="hidden shrink-0 nav-overlay:flex">
                <BrandMark theme="dark" size={30} alt="" />
              </span>
              <span className="text-brand-primary nav-overlay:text-white max-[359px]:hidden transition-colors font-extrabold tracking-tight text-sm md:text-base whitespace-nowrap">
                KingGen Ministries
              </span>
            </Link>

            <div className="hidden lg:flex items-center gap-1 flex-1 min-w-0">
              {primaryLinks.map((item) => {
                const active = isActiveLink(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={navLinkClass(active)}
                  >
                    {item.label}
                  </Link>
                );
              })}

              {secondaryLinks.map((item) => {
                const active = !item.external && isActiveLink(item.href);
                const className = navLinkClass(active);

                return item.external ? (
                  <a
                    key={item.href}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${className} inline-flex items-center gap-1.5`}
                  >
                    {item.label}
                    <ExternalLinkIcon className="w-3.5 h-3.5" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                ) : (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={className}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>

            <div className="hidden lg:block flex-shrink-0">
              <Button href="/donate" variant="gold" size="sm" icon={<HeartIcon className="w-4 h-4" />}>
                Donate
              </Button>
            </div>

            <div className="flex items-center gap-2 lg:hidden ml-auto">
              <Button href="/donate" variant="gold" size="sm" className="text-xs px-4 min-h-11">
                Donate
              </Button>
              <button
                ref={mobileMenuButtonRef}
                type="button"
                className={`p-2.5 rounded-full transition-colors bg-brand-light hover:bg-brand-primary hover:text-white text-brand-primary nav-overlay:bg-white/10 nav-overlay:text-white nav-overlay:ring-1 nav-overlay:ring-white/30 nav-overlay:hover:bg-white/20 ${
                  mobileMenuOpen ? "invisible pointer-events-none" : ""
                }`}
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-navigation-drawer"
              >
                {mobileMenuOpen ? <XIcon className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </nav>
      </header>

      {mobileMenuOpen && (
        <>
          <button
            type="button"
            className="lg:hidden fixed inset-0 top-12 md:top-14 z-[9998] bg-black/25 backdrop-blur-[2px]"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close mobile menu"
            tabIndex={-1}
          />
          <div
            ref={mobileMenuRef}
            id="mobile-navigation-drawer"
            className="lg:hidden fixed top-12 md:top-14 left-0 right-0 z-[9999] max-h-[calc(100dvh-3rem)] md:max-h-[calc(100dvh-3.5rem)] overflow-y-auto overscroll-contain rounded-b-3xl border-b border-brand-light shadow-2xl"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
            style={{
              backgroundImage: "url('/brand/curated/bg/light-watermark-portrait.png')",
              backgroundSize: "cover",
              backgroundPosition: "center right",
            }}
          >
            <div className="absolute inset-0 bg-white/90" />

            <div className="relative z-10 container mx-auto px-4 py-6">
              <div className="flex justify-end mb-2">
                <button
                  type="button"
                  className="inline-flex items-center justify-center rounded-lg p-3 text-brand-primary transition-colors hover:bg-brand-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close navigation menu"
                >
                  <XIcon className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-1 mb-6">
                {primaryLinks.map((item) => {
                  const active = isActiveLink(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`block py-3 px-4 rounded-xl font-medium text-lg transition-colors ${
                        active
                          ? "bg-brand-soft text-brand-primary border border-brand-light"
                          : "text-brand-primary hover:bg-brand-soft/70"
                      }`}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </div>

              <div className="border-t border-brand-light pt-6">
                <p className="px-4 text-xs font-semibold text-brand-primary/65 uppercase tracking-wider mb-3">
                  Resources
                </p>
                <div className="space-y-1">
                  {secondaryLinks.map((item) => {
                    const content = (
                      <>
                        <span className="flex items-center gap-2 font-medium text-brand-primary">
                          {item.label}
                          {item.external && <ExternalLinkIcon className="w-4 h-4" />}
                        </span>
                        {item.description && (
                          <span className="block text-sm text-brand-primary/70">{item.description}</span>
                        )}
                      </>
                    );

                    return item.external ? (
                      <a
                        key={item.href}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block py-3 px-4 hover:bg-brand-soft/70 rounded-xl"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        {content}
                      </a>
                    ) : (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="block py-3 px-4 hover:bg-brand-soft/70 rounded-xl"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        {content}
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}
