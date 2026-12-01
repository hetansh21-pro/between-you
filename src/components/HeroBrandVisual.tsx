import Image from "next/image";

export function HeroBrandVisual() {
  return (
    <div className="flex aspect-[16/10] w-full items-center justify-center bg-white px-4 py-6 sm:aspect-[4/3] sm:px-8 sm:py-8">
      <Image
        src="/images/hero-brand.png"
        alt="Between You — When things aren't aligned, we're the connection that makes everything work perfectly."
        width={1010}
        height={572}
        priority
        className="h-auto w-full max-w-[520px] object-contain"
      />
    </div>
  );
}
