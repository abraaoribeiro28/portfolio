import type { Job } from "@/config/site";

export function CareerStep({ job }: { job: Job }) {
  const { period, company, role, focus, highlights, tags } = job;

  return (
    <>
      <p className="text-[clamp(1.75rem,8vw,2.5rem)] leading-none font-medium tracking-[-0.035em] whitespace-nowrap tabular-nums lg:text-[clamp(1.75rem,2.9vw,2.75rem)]">
        {period}
      </p>
      <h3 className="mt-4 text-lg leading-tight font-medium">{company}</h3>
      <p className="mt-1 mb-5 text-sm">{role}</p>

      <div className="border-t border-white/20 pt-4 pb-4 lg:mt-auto">
        <p className="text-xl leading-tight font-medium tracking-[-0.02em] text-balance">
          {focus.title}
        </p>
        <p className="mt-1.5 text-[0.9375rem] leading-snug text-pretty">
          {focus.detail}
        </p>
      </div>
      <ul className="divide-y divide-white/20 border-t border-white/20 text-[0.9375rem] leading-snug">
        {highlights.map((highlight) => (
          <li key={highlight} className="py-2.5 text-pretty">
            {highlight}
          </li>
        ))}
      </ul>

      <ul aria-label="Tecnologias" className="mt-3 flex flex-wrap gap-1.5">
        {tags.map((tag) => (
          <li
            key={tag}
            className="rounded-full border border-white/35 px-3 py-1 text-xs"
          >
            {tag}
          </li>
        ))}
      </ul>
    </>
  );
}
