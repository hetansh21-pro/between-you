import { siteConfig } from "@/config/site";

interface BrandLogoProps {
  variant?: "dark" | "light";
}

/**
 * Custom vector-crisp Between You logo mark: 6 minimal interlocking horizontal
 * alignment bars anchored by a single Signal Emerald (#0D9F6E) bridge bar,
 * paired with tight-tracked Swiss wordmark typography.
 */
export function BrandLogo({ variant = "dark" }: BrandLogoProps) {
  const isLight = variant === "light";
  const primaryBar = isLight ? "#D8E0EA" : "#0D1117";
  const accentBridge = isLight ? "#34D399" : "#0D9F6E";
  const wordPrimary = isLight ? "text-[#D8E0EA]" : "text-[#0D1117]";
  const wordSecondary = isLight ? "text-[#9CA3AF]" : "text-[#4B5563]";

  return (
    <span
      className="group inline-flex shrink-0 items-center gap-3 select-none whitespace-nowrap"
      aria-label={siteConfig.companyName}
    >
      <svg
        viewBox="0 0 40 30"
        aria-hidden="true"
        className="h-[22px] w-auto shrink-0 transition-transform duration-300 ease-out group-hover:scale-105"
      >
        <rect x="0" y="0" width="24" height="3" fill={primaryBar} />
        <rect x="12" y="5.4" width="28" height="3" fill={primaryBar} />
        <rect x="0" y="10.8" width="24" height="3" fill={primaryBar} />
        <rect x="8" y="16.2" width="32" height="3" fill={accentBridge} />
        <rect x="8" y="21.6" width="32" height="3" fill={primaryBar} />
        <rect x="8" y="27" width="32" height="3" fill={primaryBar} />
      </svg>

      <span className="inline-flex items-baseline gap-1.5 text-[15px] leading-none tracking-[0.14em] uppercase sm:text-[16px]">
        <span className={`font-bold ${wordPrimary}`}>Between</span>
        <span className={`font-normal ${wordSecondary}`}>You</span>
      </span>
    </span>
  );
}
