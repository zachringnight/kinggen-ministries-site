import Image from "next/image";

type LogoTheme = "light" | "dark";
type BrandMarkTheme = LogoTheme | "soft";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  variant?: "horizontal" | "stacked" | "icon";
  theme?: LogoTheme;
}

const iconSizes: Record<NonNullable<LogoProps["size"]>, number> = {
  sm: 32,
  md: 40,
  lg: 52,
};

const lockupSrc: Record<LogoTheme, string> = {
  light: "/brand/curated/logo/lockup-light-horizontal.png",
  dark: "/brand/curated/logo/lockup-transparent-white.png",
};

const lockupWidths: Record<NonNullable<LogoProps["size"]>, number> = {
  sm: 150,
  md: 210,
  lg: 320,
};

interface BrandMarkProps {
  theme?: BrandMarkTheme;
  size?: number;
  alt?: string;
  className?: string;
  priority?: boolean;
}

export function BrandMark({
  size = 32,
  alt = "KingGen Ministries logo mark",
  className = "",
  priority = false,
}: BrandMarkProps) {
  return (
    <Image
      src="/brand/curated/logo/stone-mark.webp"
      alt={alt}
      width={795}
      height={1307}
      sizes={`${size}px`}
      style={{ width: size, height: size }}
      className={`shrink-0 object-contain ${className}`}
      priority={priority}
    />
  );
}

interface BrandLockupProps {
  theme?: LogoTheme;
  size?: NonNullable<LogoProps["size"]>;
  alt?: string;
  className?: string;
  priority?: boolean;
}

export function BrandLockup({
  theme = "light",
  size = "md",
  alt = "KingGen Ministries",
  className = "",
  priority = false,
}: BrandLockupProps) {
  const width = lockupWidths[size];
  const imageSrc = lockupSrc[theme];

  return (
    <Image
      src={imageSrc}
      alt={alt}
      width={width}
      height={Math.round(width * (theme === "dark" ? 501 / 800 : 360 / 820))}
      className={`h-auto object-contain max-w-full ${className}`}
      priority={priority}
    />
  );
}

export default function Logo({ className = "", size = "md", variant = "horizontal", theme = "light" }: LogoProps) {
  const iconSize = iconSizes[size];
  const markTheme: BrandMarkTheme = theme === "dark" ? "dark" : "light";

  if (variant === "icon") {
    return <BrandMark theme={markTheme} size={iconSize} className={className} priority />;
  }

  return <BrandLockup theme={theme} size={size} className={className} priority />;
}

export function LogoIcon({
  className = "",
  size = 48,
  theme = "light",
}: {
  className?: string;
  size?: number;
  theme?: "light" | "dark";
}) {
  return <BrandMark theme={theme} size={size} alt="KingGen Ministries logo mark" className={className} />;
}
