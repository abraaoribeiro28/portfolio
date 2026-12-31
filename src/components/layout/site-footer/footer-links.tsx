import { DownloadIcon, MailIcon, WhatsAppIcon } from "@/components/ui/icons";
import { contact, navItems, resume } from "@/config/site";

/** The footer is the contact area, so it does not link to itself. */
const pageLinks = navItems.filter(({ href }) => href !== "#contato");

const linkClass =
  "inline-flex min-h-9 items-center gap-3 text-white/80 transition-colors hover:text-white";
const iconClass =
  "grid size-8 shrink-0 place-items-center rounded-full bg-white text-accent";

export function FooterLinks() {
  return (
    <div className="flex flex-wrap gap-x-12 gap-y-10 lg:flex-nowrap lg:gap-x-20 lg:pt-2">
      <nav
        aria-labelledby="footer-pages"
        data-footer="part"
        className="[--delay:240ms]"
      >
        <h3 id="footer-pages" className="text-xl font-medium tracking-[-0.02em]">
          Navegação
        </h3>
        <ul className="mt-3">
          {pageLinks.map(({ label, href }) => (
            <li key={href}>
              <a href={href} className={linkClass}>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div data-footer="part" className="[--delay:320ms]">
        <h3 className="text-xl font-medium tracking-[-0.02em]">Contato</h3>
        <ul className="mt-3 space-y-1.5">
          <li>
            <a href={`mailto:${contact.email}`} className={linkClass}>
              <span className={iconClass}>
                <MailIcon className="size-4" />
              </span>
              {contact.email}
            </a>
          </li>
          <li>
            <a
              href={contact.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp (abre em nova aba)"
              className={linkClass}
            >
              <span className={iconClass}>
                <WhatsAppIcon className="size-4" />
              </span>
              WhatsApp
            </a>
          </li>
          <li>
            <a
              href={resume.href}
              download={resume.fileName}
              className={linkClass}
            >
              <span className={iconClass}>
                <DownloadIcon className="size-4" />
              </span>
              Currículo em PDF
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
}
