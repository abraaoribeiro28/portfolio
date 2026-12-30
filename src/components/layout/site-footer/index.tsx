import { SocialLinks } from "@/components/ui/social-links";
import { Copyright } from "./copyright";
import { FooterInvite } from "./footer-invite";
import { FooterLinks } from "./footer-links";
import { FooterMotion } from "./footer-motion";
import { FooterWordmark } from "./footer-wordmark";
import "./site-footer.css";

/** Closes the page and is the target of the "Contato" links. */
export function SiteFooter() {
  return (
    <FooterMotion
      id="contato"
      labelledBy="footer-title"
      className="bg-surface text-white lg:p-3"
    >
      <div className="@container relative isolate overflow-clip rounded-t-panel bg-ember-night px-5 pt-14 pb-6 sm:px-8 lg:rounded-panel lg:px-9 lg:pt-20 lg:pb-9">
        <div
          aria-hidden="true"
          data-depth="-28"
          className="absolute -top-32 left-[46%] -z-10 size-96 rounded-full border-[5rem] border-white/4"
        />
        <div
          aria-hidden="true"
          data-footer="light"
          className="absolute top-1/2 left-1/2 -z-10 -mt-[22rem] -ml-[22rem] hidden size-[44rem] bg-radial from-accent/40 to-transparent to-70% opacity-0 lg:block"
        />
        <div className="flex flex-col gap-12 lg:flex-row lg:justify-between">
          <FooterInvite />
          <FooterLinks />
        </div>
        <FooterWordmark />
        <div className="mt-4 flex flex-col-reverse gap-5 sm:flex-row sm:items-center sm:justify-between lg:mt-0">
          <SocialLinks />
          <Copyright />
        </div>
      </div>
    </FooterMotion>
  );
}
