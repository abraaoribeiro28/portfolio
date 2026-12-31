import Image, { type StaticImageData } from "next/image";

type ScreenProps = {
  src: StaticImageData;
  alt: string;
  sizes: string;
  className?: string;
  preload?: boolean;
};

type WindowScreenProps = ScreenProps & {
  /** Page shown in the address bar. */
  path: string;
};

/** Screenshot of the panel in a browser window. The address shows it runs locally. */
export function WindowScreen({ src, alt, sizes, path, preload, className = "" }: WindowScreenProps) {
  return (
    <div className={`overflow-clip rounded-2xl bg-surface shadow-card ring-1 ring-ink/10 ${className}`}>
      <div aria-hidden="true" className="flex items-center gap-1.5 border-b border-line px-4 py-2.5">
        <span className="size-2.5 rounded-full bg-line" />
        <span className="size-2.5 rounded-full bg-line" />
        <span className="size-2.5 rounded-full bg-line" />
        <span className="ml-3 truncate rounded-full bg-surface-muted px-4 py-1 text-xs text-ink-muted">
          localhost:8000{path}
        </span>
      </div>
      <Image src={src} alt={alt} sizes={sizes} preload={preload} className="h-auto w-full" />
    </div>
  );
}

export function PhoneScreen({ src, alt, sizes, preload, className = "" }: ScreenProps) {
  return (
    <div className={`rounded-[2.25rem] bg-ink p-2 shadow-card ring-1 ring-white/15 ${className}`}>
      <Image src={src} alt={alt} sizes={sizes} preload={preload} className="h-auto w-full rounded-[1.75rem]" />
    </div>
  );
}

/** A piece of the interface on its own, such as a side panel. */
export function PanelScreen({ src, alt, sizes, className = "" }: ScreenProps) {
  return (
    <Image
      src={src}
      alt={alt}
      sizes={sizes}
      className={`h-auto rounded-2xl shadow-card ring-1 ring-ink/10 ${className}`}
    />
  );
}
