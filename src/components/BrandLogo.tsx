import Image from "next/image";
import { siteConfig } from "@/config/site";

interface BrandLogoProps {
  variant?: "dark" | "light";
}

export function BrandLogo({ variant = "dark" }: BrandLogoProps) {
  const isLight = variant === "light";

  return (
    <span className="inline-flex items-center select-none">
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
        className="h-[20px] w-auto translate-y-[2px] sm:h-[22px] xl:h-[24px]"
      />
    </span>
  );
}
