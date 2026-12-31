import { ArrowRightIcon, WhatsAppIcon } from "@/components/ui/icons";
import { contact } from "@/config/site";

export function FooterInvite() {
  return (
    <div>
      <h2
        id="footer-title"
        className="text-[clamp(1.75rem,8vw,3.75rem)] lg:text-[clamp(2.25rem,4.2cqw,3.75rem)] leading-[1.05] font-medium tracking-[-0.035em]"
      >
        {/* Masks each line while it slides up, descenders included. */}
        <span className="-mb-[0.16em] block overflow-clip pb-[0.16em]">
          <span data-footer="title" className="block">
            O próximo projeto{" "}
          </span>
        </span>
        <span className="-mb-[0.16em] block overflow-clip pb-[0.16em]">
          <span data-footer="title" className="block [--delay:90ms]">
            começa com uma <span className="text-accent-vivid">conversa</span>
          </span>
        </span>
      </h2>
      <div data-footer="part" className="mt-8 flex flex-wrap gap-3 [--delay:180ms]">
        <a
          href={`mailto:${contact.email}`}
          className="group inline-flex min-h-14 items-center gap-4 rounded-full bg-accent py-1.5 pr-1.5 pl-7 font-medium transition-colors hover:bg-white hover:text-ink"
        >
          Me mande um e-mail
          <span className="grid size-11 place-items-center rounded-full bg-white text-accent transition-colors group-hover:bg-accent group-hover:text-white">
            <ArrowRightIcon className="size-5 -rotate-45 transition-transform duration-300 group-hover:rotate-0" />
          </span>
        </a>
        <a
          href={contact.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chamar no WhatsApp (abre em nova aba)"
          className="inline-flex min-h-14 items-center gap-3 rounded-full border border-white/40 px-7 font-medium transition-colors hover:border-white hover:bg-white hover:text-ink"
        >
          <WhatsAppIcon className="size-5" />
          Chamar no WhatsApp
        </a>
      </div>
    </div>
  );
}
