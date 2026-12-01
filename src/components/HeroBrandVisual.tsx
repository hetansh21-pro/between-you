import Image from "next/image";
import { siteConfig } from "@/config/site";

export function HeroBrandVisual() {
  return (
    <div className="flex aspect-[16/10] w-full flex-col items-center justify-center bg-white px-5 py-7 sm:aspect-[4/3] sm:px-10 sm:py-10">
      {/* 1. Handcrafted Vector Stacked-Bars Icon */}
      <svg
        viewBox="0 0 180 128"
        className="h-auto w-[124px] sm:w-[158px] lg:w-[172px]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Top 3 staggered blue bars ("when things aren't aligned") */}
        <rect x="6" y="4" width="104" height="16" fill="#0038FF" />
        <rect x="52" y="25" width="118" height="16" fill="#0038FF" />
        <rect x="6" y="46" width="104" height="16" fill="#0038FF" />

        {/* Green connecting bar + aligned bottom blue stack ("the connection") */}
        <rect x="38" y="67" width="132" height="16" fill="#089E28" />
        <rect x="38" y="88" width="132" height="16" fill="#0038FF" />
        <rect x="38" y="109" width="132" height="16" fill="#0038FF" />
      </svg>

      {/* 2. Official Image Text Logo */}
      <div className="mt-5 flex justify-center sm:mt-7">
        <Image
          src="/images/logo-wordmark.png"
          alt={siteConfig.companyName}
          width={803}
          height={81}
          priority
          className="h-auto w-[235px] sm:w-[320px] lg:w-[355px]"
        />
      </div>

      {/* 3. Framed Two-Line Brand Statement */}
      <div className="mt-4 flex w-full max-w-[270px] items-center justify-center gap-2.5 sm:mt-5 sm:max-w-[360px] sm:gap-3.5 lg:max-w-[390px]">
        <span className="hidden h-px flex-1 bg-[#1E293B]/65 xs:block sm:block" />
        <p className="text-center text-[10.5px] font-medium leading-[1.45] text-[#111827] sm:text-[12.5px] lg:text-[13px]">
          When things aren&apos;t aligned, we&apos;re the{" "}
          <span className="font-semibold text-[#089E28]">connection</span>
          <br />
          that makes everything work{" "}
          <span className="font-semibold text-[#0038FF]">perfectly</span>.
        </p>
        <span className="hidden h-px flex-1 bg-[#1E293B]/65 xs:block sm:block" />
      </div>
    </div>
  );
}
