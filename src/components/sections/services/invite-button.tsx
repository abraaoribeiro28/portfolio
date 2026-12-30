import { ArrowRightIcon } from "@/components/ui/icons";
import { contact, type Service } from "@/config/site";

const tones = {
  light: { button: "bg-white text-ink", arrow: "bg-accent text-white" },
  dark: { button: "bg-ink text-white", arrow: "bg-white text-ink" },
  accent: { button: "bg-accent text-white", arrow: "bg-white text-accent" },
} as const;

type InviteButtonProps = {
  invite: Service["invite"];
  tone: keyof typeof tones;
};

/** Opens an e-mail whose subject already says which service it is about. */
export function InviteButton({ invite, tone }: InviteButtonProps) {
  const { button, arrow } = tones[tone];

  return (
    <a
      href={`mailto:${contact.email}?subject=${encodeURIComponent(invite.subject)}`}
      className={`group inline-flex min-h-12 w-fit items-center gap-4 rounded-full py-1.5 pr-1.5 pl-6 font-medium lg:min-h-14 lg:pl-7 ${button}`}
    >
      {invite.label}
      <span
        className={`grid size-9 place-items-center rounded-full lg:size-11 ${arrow}`}
      >
        <ArrowRightIcon className="size-4 -rotate-45 transition-transform duration-300 group-hover:rotate-0 lg:size-5" />
      </span>
    </a>
  );
}
