import { ArrowRightIcon, DownloadIcon } from "@/components/ui/icons";
import { resume } from "@/config/site";
import { delay } from "./delay";

const buttonClass =
  "inline-flex min-h-11 items-center gap-2 rounded-full px-3.5 text-[0.9375rem] @sm:px-4 font-medium whitespace-nowrap transition-colors";

/** Serves both audiences: clients start a conversation, recruiters get the résumé. */
export function ContactCard() {
  return (
    <div
      data-reveal="contact"
      style={delay({ entrance: 800 })}
      className="max-w-xl rounded-3xl bg-surface-muted p-5 shadow-card lg:max-w-none"
    >
      <p className="text-[clamp(1.25rem,5.6cqw,1.75rem)] leading-tight font-medium tracking-[-0.02em]">
        Tem um projeto ou uma vaga?
      </p>
      <p className="mt-1.5 text-[clamp(0.9375rem,3.6cqw,1.125rem)] text-ink-muted">
        Me conte o que você precisa.
      </p>
      <div className="mt-5 flex flex-wrap gap-1.5 @sm:gap-2">
        <a
          href="#contato"
          className={`${buttonClass} bg-accent text-white hover:bg-ink`}
        >
          Vamos conversar
          {/* Hidden in narrow columns so both buttons share one line. */}
          <ArrowRightIcon className="size-4 @max-sm:hidden" />
        </a>
        <a
          href={resume.href}
          download={resume.fileName}
          aria-label="Baixar currículo em PDF"
          className={`${buttonClass} border border-ink/25 hover:border-ink hover:bg-ink hover:text-white`}
        >
          Currículo
          <DownloadIcon className="size-4" />
        </a>
      </div>
    </div>
  );
}
