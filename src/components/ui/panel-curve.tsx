/**
 * S-curve that rises from a panel's edge to the tab on its right. The path runs
 * past its box, under both of them, so no seam shows.
 */
export function PanelCurve({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 96 68"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`overflow-visible ${className}`}
    >
      <path d="M0 68C54 68 42 0 96 0H104V76H0Z" />
    </svg>
  );
}
