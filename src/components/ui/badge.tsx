import type { ReactNode } from "react";

const tones = {
  light: "border-line text-ink",
  onAccent: "border-white/60 text-white",
} as const;

type BadgeProps = {
  children: ReactNode;
  tone?: keyof typeof tones;
};

export function Badge({ children, tone = "light" }: BadgeProps) {
  return (
    <p
      className={`inline-flex w-fit items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm ${tones[tone]}`}
    >
      {children}
    </p>
  );
}
