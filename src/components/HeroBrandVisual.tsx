export function HeroBrandVisual() {
  return (
    <div
      className="flex aspect-[16/10] w-full flex-col items-center justify-center bg-white px-5 py-7 sm:aspect-[4/3] sm:px-10 sm:py-10"
      role="img"
      aria-label="Between You — When things aren't aligned, we're the connection that makes everything work perfectly."
    >
      {/* 1. Handcrafted Vector Stacked-Bars Icon (No raster image) */}
      <svg
        viewBox="0 0 180 132"
        className="w-[120px] sm:w-[156px] lg:w-[172px] h-auto"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Top 3 staggered blue bars ("when things aren't aligned") */}
        <rect x="6" y="4" width="102" height="17" rx="1" fill="#0038FF" />
        <rect x="52" y="26" width="118" height="17" rx="1" fill="#0038FF" />
        <rect x="6" y="48" width="102" height="17" rx="1" fill="#0038FF" />

        {/* Green connecting bar + aligned bottom blue stack ("the connection") */}
        <rect x="38" y="70" width="132" height="17" rx="1" fill="#089E28" />
        <rect x="38" y="92" width="132" height="17" rx="1" fill="#0038FF" />
        <rect x="38" y="114" width="132" height="17" rx="1" fill="#0038FF" />
      </svg>

      {/* 2. Pure Code Wordmark ("BETWEEN YOU" with stylized 3-bar blue E) */}
      <div
        className="mt-4 flex items-center justify-center gap-[3px] text-[1.45rem] font-extrabold tracking-[0.04em] text-[#0A0C10] sm:mt-6 sm:gap-[4px] sm:text-[2rem] lg:text-[2.15rem] leading-none select-none"
        aria-hidden="true"
      >
        <span>B</span>
        {/* Stylized 3-bar blue E */}
        <span className="mx-[1px] inline-flex flex-col justify-between h-[0.72em] w-[0.68em]">
          <span className="block h-[22%] w-full rounded-[0.5px] bg-[#0038FF]" />
          <span className="block h-[22%] w-full rounded-[0.5px] bg-[#0038FF]" />
          <span className="block h-[22%] w-full rounded-[0.5px] bg-[#0038FF]" />
        </span>
        <span>TWEEN&nbsp;YOU</span>
      </div>

      {/* 3. Framed Two-Line Brand Statement */}
      <div className="mt-3.5 flex w-full max-w-[390px] items-center justify-center gap-2.5 sm:mt-5 sm:gap-3.5">
        <span className="hidden h-px flex-1 bg-[#1E293B]/65 xs:block sm:block" />
        <p className="text-center text-[11px] font-medium leading-[1.45] text-[#111827] sm:text-[13px] lg:text-[13.5px]">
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
