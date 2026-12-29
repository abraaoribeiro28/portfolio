import Image from "next/image";
import portrait from "@/assets/abraao-hero.webp";
import { siteConfig } from "@/config/site";

export function HeroPortrait() {
  return (
    <div className="pointer-events-none relative mx-auto mt-6 w-full max-w-xl motion-safe:animate-settle lg:absolute lg:bottom-0 lg:left-[calc(51%-var(--portrait-width)/2)] lg:z-10 lg:mt-0 lg:w-(--portrait-width) lg:max-w-none">
      <Image
        src={portrait}
        alt={`Retrato de ${siteConfig.name}, de camisa escura e mãos entrelaçadas`}
        sizes="(min-width: 1024px) 57vw, (min-width: 576px) 576px, 100vw"
        loading="eager"
        fetchPriority="high"
        data-depth="-8"
        data-scroll="portrait"
        className="h-auto w-full"
      />
    </div>
  );
}
