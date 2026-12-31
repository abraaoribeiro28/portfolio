import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";

type DetailProps = {
  title: string;
  text: string;
  className: string;
  children: ReactNode;
};

/** A small decision with its picture. The parent grid sets the width. */
export function Detail({ title, text, className, children }: DetailProps) {
  return (
    <li
      data-case="part"
      className={`flex flex-col overflow-clip rounded-panel bg-surface-muted ${className}`}
    >
      <div className="p-5 lg:p-8">
        <h3 className="text-2xl leading-tight font-medium tracking-[-0.025em]">{title}</h3>
        <p className="mt-2 max-w-xl leading-snug text-pretty text-ink-muted lg:text-lg lg:leading-snug">
          {text}
        </p>
      </div>
      <div className="flex min-h-0 flex-1 flex-col justify-end pl-5 lg:pl-8">{children}</div>
    </li>
  );
}

type DetailScreenProps = {
  src: StaticImageData;
  alt: string;
  sizes: string;
  className: string;
};

/** Runs off the bottom right corner of the card. */
export function DetailScreen({ src, alt, sizes, className }: DetailScreenProps) {
  return (
    <Image
      src={src}
      alt={alt}
      sizes={sizes}
      className={`w-full rounded-tl-2xl object-cover shadow-card ring-1 ring-ink/10 ${className}`}
    />
  );
}
