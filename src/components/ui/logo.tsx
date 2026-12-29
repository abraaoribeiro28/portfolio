import type { SVGProps } from "react";

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M16 2 30 30h-7.8L16 17.1 9.8 30H2L16 2Z" />
      <circle cx="16" cy="27.2" r="2.8" />
    </svg>
  );
}
