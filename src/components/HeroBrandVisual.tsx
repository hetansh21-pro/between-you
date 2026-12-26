import Image from "next/image";

export function HeroBrandVisual() {
  return (
    <div className="image-shine-sweep relative flex aspect-[16/10] w-full items-center justify-center rounded-2xl bg-[#E1E7EF] px-3 py-4 sm:aspect-[4/3] sm:px-6 sm:py-6">
      <Image
        src="/images/hero-brand.png"
        alt="Between You — When things aren't aligned, we're the connection that makes everything work perfectly."
        width={1920}
        height={1080}
        unoptimized
        priority
        sizes="(min-width: 1024px) 580px, 100vw"
        className="h-auto w-full object-contain"
      />
    </div>
  );
}
