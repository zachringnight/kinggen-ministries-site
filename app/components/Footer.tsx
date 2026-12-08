import Link from "next/link";
import { siteConfig } from "../config/site";
import { LocationIcon, InstagramIcon, FacebookIcon } from "./Icons";
import { BrandLockup } from "./Logo";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  // Slim footer — full link list lives in the header's Resources dropdown.
  const mainLinks = [
    { href: "/get-support", label: "Client Information" },
    { href: "/about", label: "About" },
    { href: "/services", label: "Services" },
    ...(siteConfig.serviceAvailability.acceptingExternalReferrals
      ? [{ href: "/for-referrers", label: "For Referrers" }]
      : []),
    { href: "/donate", label: "Donate" },
  ];

  return (
    <footer className="relative overflow-hidden">
      <div className="surface-sanctuary relative isolate">
        <div className="footer-inner relative z-10 container mx-auto px-4 lg:px-8 pt-8 pb-[max(2rem,env(safe-area-inset-bottom))] md:py-12">
          <div className="grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] gap-6 mb-6">
            <div>
              <Link href="/" className="inline-flex items-center gap-3" aria-label="KingGen Ministries Home">
                <BrandLockup theme="dark" size="sm" />
              </Link>

              <p className="mt-3 text-sm text-white/95 max-w-xl leading-relaxed">
                {siteConfig.serviceAvailability.acceptingExternalReferrals
                  ? "Free Gospel-centered counseling for women in need. We partner with churches, referrers, and donors to remove cost barriers to care."
                  : `No-cost, Gospel-centered counseling for women. ${siteConfig.serviceAvailability.notice}`}
              </p>

              <div className="mt-4 flex flex-col gap-2 text-sm text-white/95">
                <address className="not-italic">
                  <a
                    href={siteConfig.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-start gap-2 leading-snug underline-offset-4 hover:text-white hover:underline transition-colors"
                    aria-label={`${siteConfig.address.line2}, ${siteConfig.address.city}, ${siteConfig.address.state} ${siteConfig.address.zip} on Google Maps (opens in a new tab)`}
                  >
                    <LocationIcon className="w-4 h-4 flex-shrink-0 mt-0.5" />
                    <span>
                      {siteConfig.address.line2}, {siteConfig.address.line3}, {siteConfig.address.city},{" "}
                      {siteConfig.address.state} {siteConfig.address.zip}
                    </span>
                  </a>
                </address>
              </div>
            </div>

            <div className="border-t border-white/20 pt-5 lg:justify-self-end lg:border-0 lg:pt-0">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white mb-3">Explore</p>
              <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-x-4 text-sm lg:flex lg:flex-col">
                {mainLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="inline-flex min-h-11 items-center text-white/95 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <a
                  href={siteConfig.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-11 rounded-full bg-white/12 flex items-center gap-2 px-4 text-white hover:bg-white/22 transition-colors font-semibold"
                  aria-label="@kinggenministries on Instagram (opens in a new tab)"
                >
                  <InstagramIcon className="w-4 h-4" />
                  <span className="text-sm">@kinggenministries</span>
                </a>
                <a
                  href={siteConfig.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 rounded-full bg-white/12 flex items-center justify-center text-white hover:bg-white/22 transition-colors"
                  aria-label="KingGen Ministries on Facebook (opens in a new tab)"
                >
                  <FacebookIcon className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 md:pr-16 pt-4 border-t border-white/20 text-xs text-white/95">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <p>
                &copy; {currentYear} {siteConfig.name}
              </p>
              <span className="hidden sm:inline text-white/95">&middot;</span>
              <p>501(c)(3) EIN: {siteConfig.ein}</p>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <Link href="/privacy" className="inline-flex min-h-11 items-center hover:text-white transition-colors">
                Privacy
              </Link>
              <Link href="/disclaimer" className="inline-flex min-h-11 items-center hover:text-white transition-colors">
                Disclaimer
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
