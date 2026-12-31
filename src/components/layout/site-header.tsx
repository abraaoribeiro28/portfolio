import { Logo } from "@/components/ui/logo";
import { homeAnchor, navItems, siteConfig } from "@/config/site";
import { MobileMenu } from "./mobile-menu";

export function SiteHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-40 flex items-center justify-between px-5 py-5 sm:px-8 lg:px-12 lg:py-8">
      {/* A plain anchor: at home, the logo only scrolls back to the top. */}
      <a
        href={homeAnchor("conteudo")}
        aria-label={`${siteConfig.name}, voltar ao início`}
        className="grid size-11 place-items-center rounded-full text-white"
      >
        <Logo className="size-8" />
      </a>

      <nav aria-label="Principal" className="hidden lg:block">
        <ul className="flex items-center gap-2 xl:gap-6">
          {navItems.map(({ label, href }) => (
            <li key={href}>
              <a
                href={href}
                className="block rounded-full px-3 py-2.5 text-[0.9375rem] font-medium text-ink transition-colors hover:text-accent"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <MobileMenu />
    </header>
  );
}
