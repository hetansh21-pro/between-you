import Image from "next/image";
import { siteConfig } from "@/config/site";

interface BrandLogoProps {
  variant?: "dark" | "light";
}

export function BrandLogo({ variant = "dark" }: BrandLogoProps) {
  const isLight = variant === "light";

  return (
    <span className="group inline-flex items-center gap-3 select-none">
      <span
        className={`inline-flex shrink-0 items-center justify-center transition-transform duration-300 ease-out group-hover:scale-105 group-hover:-rotate-2 ${
          isLight ? "rounded-md bg-white p-1.5 shadow-xs" : ""
        }`}
      >
        <Image
          src="/images/header-icon.png"
          alt=""
          width={488}
          height={376}
          unoptimized
          priority
          aria-hidden="true"
          className={
            isLight
              ? "h-[20px] w-auto sm:h-[22px]"
              : "h-[24px] w-auto sm:h-[27px]"
          }
        />
      </span>
      <Image
        src={
          isLight
            ? "/images/logo-wordmark-light.png"
            : "/images/logo-wordmark.png"
        }
        alt={siteConfig.companyName}
        width={803}
        height={81}
        priority
        className="h-[18px] w-auto translate-y-[1px] sm:h-[20px] xl:h-[22px]"
      />
    </span>
  );
}
