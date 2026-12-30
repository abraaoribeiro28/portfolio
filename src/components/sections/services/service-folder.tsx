import type { ComponentType, SVGProps } from "react";
import {
  CheckIcon,
  GlobeIcon,
  PenIcon,
  ShieldIcon,
  WindowIcon,
  ZapIcon,
} from "@/components/ui/icons";
import type { Service } from "@/config/site";
import { AutomationArt } from "./art/automation-art";
import { DesignArt } from "./art/design-art";
import { SitesArt } from "./art/sites-art";
import { SupportArt } from "./art/support-art";
import { SystemsArt } from "./art/systems-art";
import { FolderTab } from "./folder-tab";
import { InviteButton } from "./invite-button";

/** `--folder` is the flat color at the top of the body, shared with the tab. */
const tones = {
  ember: {
    folder: "text-white [--folder:var(--color-accent)]",
    body: "bg-ember-rise",
    muted: "text-white",
    line: "border-white/40",
    button: "light",
  },
  night: {
    folder: "text-white [--folder:var(--color-ink)]",
    body: "bg-ember-night",
    muted: "text-white/80",
    line: "border-white/25",
    button: "light",
  },
  amber: {
    folder: "text-ink [--folder:var(--color-amber)]",
    body: "bg-amber-rise",
    muted: "text-ink",
    line: "border-ink/30",
    button: "dark",
  },
  light: {
    folder: "text-ink [--folder:var(--color-surface-muted)]",
    body: "bg-(--folder)",
    muted: "text-ink-muted",
    line: "border-ink/15",
    button: "accent",
  },
  coal: {
    folder: "text-white [--folder:var(--color-coal)]",
    body: "bg-coal-rise",
    muted: "text-white/85",
    line: "border-white/30",
    button: "light",
  },
} as const;

type Look = {
  tone: keyof typeof tones;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
  Art: ComponentType;
};

const looks: Record<Service["id"], Look> = {
  sites: { tone: "ember", Icon: GlobeIcon, Art: SitesArt },
  systems: { tone: "night", Icon: WindowIcon, Art: SystemsArt },
  automation: { tone: "amber", Icon: ZapIcon, Art: AutomationArt },
  design: { tone: "light", Icon: PenIcon, Art: DesignArt },
  support: { tone: "coal", Icon: ShieldIcon, Art: SupportArt },
};

type ServiceFolderProps = {
  service: Service;
  isFirst: boolean;
  isLast: boolean;
};

export function ServiceFolder({ service, isFirst, isLast }: ServiceFolderProps) {
  const { id, anchor, label, title, description, deliverables, invite } = service;
  const { tone, Icon, Art } = looks[id];
  const { folder, body, muted, line, button } = tones[tone];

  return (
    <article className={`relative flex h-full flex-col pt-(--tab) ${folder}`}>
      <FolderTab
        href={`#${anchor}`}
        label={label}
        Icon={Icon}
        isFirst={isFirst}
        isLast={isLast}
      />
      <div
        data-services="body"
        className={`relative isolate min-h-0 flex-1 overflow-clip rounded-panel ${body} ${isFirst ? "rounded-tl-none" : ""} ${isLast ? "rounded-tr-none" : ""}`}
      >
        <div
          aria-hidden="true"
          data-depth="24"
          className="absolute right-[24%] -bottom-24 -z-10 size-96 rounded-full border-[5rem] border-current opacity-[0.07] lg:top-[14%] lg:right-[32%] lg:bottom-auto"
        />
        <div
          data-services="content"
          className="flex h-full flex-col gap-6 px-5 pt-7 sm:px-8 lg:flex-row lg:gap-16 lg:px-9 lg:pt-14"
        >
          <div className="flex flex-col gap-5 lg:w-[46%] lg:shrink-0 lg:justify-between lg:gap-8 lg:pb-9">
            <div>
              <h3
                data-services="part"
                className="text-[clamp(1.75rem,8vw,3rem)] leading-[1.05] font-medium tracking-[-0.035em] text-balance lg:text-[clamp(2.25rem,min(4.4cqw,7.5svh),4.5rem)]"
              >
                {title}
              </h3>
              <p
                data-services="part"
                className={`mt-3 max-w-lg leading-snug text-pretty [--delay:80ms] sm:text-lg lg:mt-6 lg:text-xl lg:leading-normal ${muted}`}
              >
                {description}
              </p>
            </div>
            <div
              data-services="part"
              className="flex flex-col gap-5 [--delay:160ms] lg:gap-8"
            >
              <ul
                aria-label="O que eu entrego"
                className="grid grid-cols-2 gap-x-3 gap-y-2 text-sm lg:gap-x-8 lg:gap-y-0 lg:text-lg"
              >
                {deliverables.map((item) => (
                  <li
                    key={item}
                    className={`flex items-center gap-2 lg:gap-3 lg:border-t lg:py-[clamp(0.625rem,1.7svh,1rem)] ${line}`}
                  >
                    <CheckIcon className="size-4 shrink-0 lg:size-5" />
                    {item}
                  </li>
                ))}
              </ul>
              <InviteButton invite={invite} tone={button} />
            </div>
          </div>
          {/* Decorative: the text beside it already explains the service. */}
          <div
            aria-hidden="true"
            data-services="art"
            className="min-h-0 flex-1 text-ink select-none"
          >
            <Art />
          </div>
        </div>
      </div>
    </article>
  );
}
