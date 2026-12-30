import Image, { type StaticImageData } from "next/image";
import { ImageIcon } from "@/components/ui/icons";

const placeholderTones = [
  "bg-ember text-white",
  "bg-surface-muted text-ink",
  "bg-ink text-white",
] as const;

type ProjectCoverProps = {
  cover?: StaticImageData;
  /** Position in the list; the placeholder colors repeat in order. */
  position: number;
};

/** Decorative: the text below the cover already names and describes the project. */
export function ProjectCover({ cover, position }: ProjectCoverProps) {
  if (cover) {
    return (
      <Image
        src={cover}
        alt=""
        placeholder="blur"
        fill
        sizes="(min-width: 64rem) 31vw, (min-width: 48rem) 46vw, 92vw"
        data-projects="cover"
        className="object-cover object-right"
      />
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`relative grid size-full place-items-center ${placeholderTones[position % placeholderTones.length]}`}
    >
      <div className="absolute top-1/4 left-1/2 aspect-square w-[85%] -translate-x-1/2 rounded-full border-[1.25rem] border-current opacity-[0.07]" />
      <ImageIcon
        data-projects="cover"
        strokeWidth={1.25}
        className="size-16 opacity-60"
      />
    </div>
  );
}
