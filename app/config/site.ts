const DEFAULT_SITE_URL = "https://kinggenministries.org";

const acceptingExternalReferrals = false;
const availabilityNotice =
  "Services are available by referral through participating dioceses, churches, pastors, and ministry organizations.";
const currentCommunityDescription =
  "KingGen Ministries provides no-cost, Gospel-centered counseling through a licensed clinical pastoral counselor for women referred by participating dioceses, churches, pastors, and ministry organizations.";
const referralPolicy = {
  title: "Services & Referrals",
  paragraphs: [
    "Our services are available to individuals referred through participating dioceses, churches, pastors, and ministry organizations.",
    "To ensure individuals receive appropriate support and are connected with the resources available to them, all appointments are arranged through an established referral process. Individuals seeking services must first be referred by their pastor, church leadership, or an affiliated ministry.",
  ],
  noteLabel: "Please Note:",
  note: "We are unable to accept unsolicited requests for appointments or direct self-referrals. If you are interested in receiving services, please speak with your pastor or ministry representative about initiating a referral on your behalf.",
};
const instagramProfile = "https://www.instagram.com/kinggenministries/";

export function normalizeSiteUrl(rawUrl: string | undefined): string {
  const trimmed = rawUrl?.trim();
  if (!trimmed) return DEFAULT_SITE_URL;

  const withProtocol = /^[a-zA-Z][a-zA-Z\d+\-.]*:\/\//.test(trimmed) ? trimmed : `https://${trimmed}`;

  try {
    const parsed = new URL(withProtocol);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return DEFAULT_SITE_URL;
    }
    // SEO/canonical fields must always point at the production domain. Reject
    // vercel.app overrides so a misconfigured NEXT_PUBLIC_SITE_URL can't leak
    // a deployment-specific host into sitemap.xml, robots.txt, or metadata.
    if (parsed.hostname.toLowerCase().endsWith(".vercel.app")) {
      return DEFAULT_SITE_URL;
    }

    return parsed.origin;
  } catch {
    return DEFAULT_SITE_URL;
  }
}

export const siteConfig = {
  name: "KingGen Ministries",
  url: normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL),
  tagline: "Gospel-centered counseling for women in need.",
  description: acceptingExternalReferrals
    ? "A 501(c)(3) nonprofit providing free clinical pastoral counseling for women. Partner with us through referrals, donations, or grants."
    : `A 501(c)(3) nonprofit providing free clinical pastoral counseling for women. ${availabilityNotice}`,
  serviceAvailability: {
    acceptingExternalReferrals,
    notice: availabilityNotice,
    currentCommunityDescription,
    referralPolicy,
  },
  address: {
    line1: "KingGen Ministries",
    line2: "1540 Keller Parkway",
    line3: "Suite 108, Box 102",
    city: "Keller",
    state: "TX",
    zip: "76248",
  },
  ein: "33-3032264",
  paypalUrl: "https://www.paypal.com/ncp/payment/7BTC79TNBLL8E",
  social: {
    instagram: instagramProfile,
    instagramHighlights: [
      {
        src: "/brand/social/social-scripture.png",
        alt: "Scripture encouragement shared by KingGen Ministries",
        title: "Scripture encouragement",
        href: instagramProfile,
      },
      {
        src: "/brand/social/social-hero.png",
        alt: "KingGen Ministries encouragement for women",
        title: "Hope for everyday life",
        href: instagramProfile,
      },
      {
        src: "/brand/social/social-prayer.png",
        alt: "Prayer and mental health support shared by KingGen Ministries",
        title: "Prayer and support",
        href: instagramProfile,
      },
    ],
    facebook: "https://www.facebook.com/profile.php?id=61573569056063",
  },
};

export const primaryNavLinks = [
  { href: "/", label: "Home" },
  { href: "/get-support", label: "Client Information" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  ...(siteConfig.serviceAvailability.acceptingExternalReferrals
    ? [{ href: "/for-referrers", label: "For Referrers" }]
    : []),
];

export const secondaryNavLinks = [
  { href: "/for-grant-writers", label: "For Grant Writers" },
  ...(siteConfig.serviceAvailability.acceptingExternalReferrals
    ? [{ href: "/testimonials", label: "Testimonials" }]
    : []),
  {
    href: siteConfig.social.instagram,
    label: "Instagram",
    description: "Follow @kinggenministries",
    external: true,
  },
  // Forms section hidden from the live site for now — page still exists in admin.
];

// Legacy export retained for compatibility.
export const navLinks = [...primaryNavLinks, ...secondaryNavLinks];

export const footerLinks = [
  { href: "/get-support", label: "Client Information" },
  // Forms section hidden from the live site for now — page still exists in admin.
  { href: "/privacy", label: "Privacy" },
  { href: "/disclaimer", label: "Disclaimer" },
];
