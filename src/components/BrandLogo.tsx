import { siteConfig } from "@/config/site";

interface BrandLogoProps {
  variant?: "dark" | "light";
}

export function BrandLogo({ variant = "dark" }: BrandLogoProps) {
  const isLight = variant === "light";

  return (
    <span className="inline-flex items-center gap-3 select-none">
      {/* Soft Dark Navy Blue + White Corporate Logo Mark */}
      <span
        className={`flex h-10 w-10 items-center justify-center rounded-lg border transition-colors ${
          isLight
            ? "border-muted-blue-300/30 bg-muted-blue-700 text-white"
            : "border-muted-blue-200 bg-muted-blue-700 text-white shadow-xs"
        }`}
        aria-hidden="true"
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Left Pillar (Client) */}
          <rect
            x="3.5"
            y="4.5"
            width="3.5"
            height="15"
            rx="1.25"
            fill="#FFFFFF"
          />
          {/* Right Pillar (Execution Partner) */}
          <rect
            x="17"
            y="4.5"
            width="3.5"
            height="15"
            rx="1.25"
            fill="#FFFFFF"
          />
          {/* Soft Navy-Blue Connecting Bridge ("Between You") */}
          <path
            d="M7 12H17"
            stroke="#C8D6E8"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <circle
            cx="12"
            cy="12"
            r="2.75"
            fill="#5580B5"
            stroke="#FFFFFF"
            strokeWidth="1.4"
          />
        </svg>
      </span>

      <span className="flex flex-col leading-none">
        <span
          className={`text-[15px] font-bold tracking-[0.04em] uppercase ${
            isLight ? "text-white" : "text-ink-900"
          }`}
        >
          {siteConfig.companyName}
        </span>
        <span
          className={`text-[10px] font-semibold uppercase tracking-[0.16em] mt-1 ${
            isLight ? "text-muted-blue-300" : "text-muted-blue-700"
          }`}
        >
          Business Solutions
        </span>
      </span>
    </span>
  );
}
