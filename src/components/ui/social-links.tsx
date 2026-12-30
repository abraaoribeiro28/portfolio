import { GitHubIcon, InstagramIcon, LinkedInIcon } from "@/components/ui/icons";
import { socialLinks } from "@/config/site";

const icons = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  instagram: InstagramIcon,
} as const;

export function SocialLinks() {
  return (
    <ul className="flex gap-2">
      {socialLinks.map(({ label, href, icon }) => {
        const Icon = icons[icon];

        return (
          <li key={label}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${label} (abre em nova aba)`}
              className="grid size-11 place-items-center rounded-full border border-white/60 text-white transition-colors hover:bg-white hover:text-accent"
            >
              <Icon className="size-[1.125rem]" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
