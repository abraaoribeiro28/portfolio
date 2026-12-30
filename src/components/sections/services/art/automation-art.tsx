import type { ComponentType, SVGProps } from "react";
import {
  BellIcon,
  CalendarIcon,
  CardIcon,
  ChatIcon,
  CheckIcon,
  SparkIcon,
} from "@/components/ui/icons";
import { ArtCard } from "./art-card";
import { order } from "./order";

type Icon = ComponentType<SVGProps<SVGSVGElement>>;

const actions: readonly { label: string; Icon: Icon }[] = [
  { label: "Agenda o horário", Icon: CalendarIcon },
  { label: "Cobra no Pix", Icon: CardIcon },
  { label: "Avisa a equipe", Icon: BellIcon },
];

/** The columns below are thirds of the width, so the lines end at their middles. */
const wires = {
  one: ["M150 0V100"],
  split: ["M150 0C150 60 50 40 50 100", "M150 0V100", "M150 0C150 60 250 40 250 100"],
} as const;

function Wires({ kind, position }: { kind: keyof typeof wires; position: number }) {
  return (
    <svg
      data-art="grow-y"
      style={order(position)}
      viewBox="0 0 300 100"
      preserveAspectRatio="none"
      className="min-h-4 w-full flex-[1_1_0px] fill-none stroke-accent-vivid"
    >
      {wires[kind].map((path) => (
        <path key={path} d={path} strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
      ))}
    </svg>
  );
}

type StepProps = {
  Icon: Icon;
  title: string;
  detail: string;
  className: string;
  iconClassName: string;
  position: number;
};

function Step({ Icon, title, detail, className, iconClassName, position }: StepProps) {
  return (
    <div
      data-art="pop"
      style={order(position)}
      className={`flex shrink-0 items-center gap-3 rounded-2xl py-2 pr-5 pl-2 shadow-card lg:gap-4 lg:rounded-3xl lg:py-4 lg:pr-8 lg:pl-4 ${className}`}
    >
      <span
        className={`grid size-9 shrink-0 place-items-center rounded-xl lg:size-14 lg:rounded-2xl ${iconClassName}`}
      >
        <Icon className="size-5 lg:size-7" />
      </span>
      <span className="leading-snug">
        <span className="block text-sm font-medium lg:text-xl">{title}</span>
        <span className="block text-xs opacity-75 lg:text-base">{detail}</span>
      </span>
    </div>
  );
}

/** A message comes in, the agent understands it, and the tasks get done. */
export function AutomationArt() {
  return (
    <ArtCard title="Fluxo de atendimento" detail="Exemplo">
      <div className="-mx-5 -mb-5 flex flex-1 flex-col items-center bg-surface-muted bg-dots px-3 pt-5 pb-5 lg:-mx-7 lg:-mb-7 lg:px-6 lg:pt-8 lg:pb-10">
        <Step
          Icon={ChatIcon}
          title="Nova mensagem"
          detail="chega no WhatsApp"
          className="bg-surface"
          iconClassName="bg-good/20"
          position={0}
        />
        <Wires kind="one" position={2} />
        <Step
          Icon={SparkIcon}
          title="Agente de IA"
          detail="entende e responde"
          className="bg-ink text-white"
          iconClassName="bg-ember"
          position={4}
        />
        <Wires kind="split" position={6} />
        <ul className="grid w-full shrink-0 grid-cols-3">
          {actions.map(({ label, Icon }, index) => (
            <li
              key={label}
              data-art="pop"
              style={order(8 + index)}
              className="relative mx-1 flex flex-col items-center gap-2 rounded-2xl bg-surface px-1.5 py-3 text-center text-xs leading-tight font-medium text-balance shadow-card lg:mx-2 lg:gap-3 lg:rounded-3xl lg:px-3 lg:py-6 lg:text-lg lg:leading-tight"
            >
              <Icon className="size-5 text-accent lg:size-8" />
              {label}
              <span className="absolute -top-1.5 right-2 grid size-5 place-items-center rounded-full bg-good lg:-top-2.5 lg:right-3 lg:size-7">
                <CheckIcon strokeWidth={2.5} className="size-3 lg:size-4" />
              </span>
            </li>
          ))}
        </ul>
      </div>
    </ArtCard>
  );
}
